import type { IAppContext } from '@toolbox/sdk';
import { IMAGE_REF_PREFIX, Task } from './types';

const IMAGE_VERSION = '1.0.0';
const MAX_DIMENSION = 1600;
const QUALITY = 0.82;
const SKIP_COMPRESSION_BYTES = 400 * 1024;

const imageStorageKey = (taskId: string, imageId: string) => `orbitImage.${taskId}.${imageId}`;

const isImageRef = (value: string) => value.startsWith(IMAGE_REF_PREFIX);

const parseImageRef = (ref: string): { taskId: string; imageId: string } | null => {
  if (!isImageRef(ref)) return null;
  const [taskId, imageId] = ref.slice(IMAGE_REF_PREFIX.length).split(':');
  if (!taskId || !imageId) return null;
  return { taskId, imageId };
};

const loadImageElement = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not decode image.'));
    image.src = src;
  });

/**
 * Shrink screenshots before they hit storage. Screenshots are the main reason
 * entries grow past the host's per-key and per-plugin advisory limits.
 */
export async function compressImage(dataUrl: string): Promise<string> {
  if (!dataUrl.startsWith('data:image/')) return dataUrl;
  if (/^data:image\/(svg|gif)/i.test(dataUrl)) return dataUrl;
  if (dataUrl.length <= SKIP_COMPRESSION_BYTES) return dataUrl;

  try {
    const image = await loadImageElement(dataUrl);
    const longest = Math.max(image.naturalWidth, image.naturalHeight);
    const scale = longest > MAX_DIMENSION ? MAX_DIMENSION / longest : 1;

    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));

    const ctx = canvas.getContext('2d');
    if (!ctx) return dataUrl;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

    const candidates = [
      canvas.toDataURL('image/webp', QUALITY),
      canvas.toDataURL('image/jpeg', QUALITY)
    ].filter((candidate) => candidate.startsWith('data:image/'));

    const best = candidates.reduce(
      (winner, candidate) => (candidate.length < winner.length ? candidate : winner),
      dataUrl
    );

    return best.length < dataUrl.length ? best : dataUrl;
  } catch (error) {
    console.warn('[sapwiki] image compression failed, keeping original', error);
    return dataUrl;
  }
}

export async function saveImage(
  context: IAppContext,
  taskId: string,
  dataUrl: string
): Promise<string> {
  const compressed = await compressImage(dataUrl);
  const imageId = crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  await context.storage.save(imageStorageKey(taskId, imageId), compressed, IMAGE_VERSION);
  return `${IMAGE_REF_PREFIX}${taskId}:${imageId}`;
}

export async function loadImage(context: IAppContext, ref: string): Promise<string | null> {
  const parsed = parseImageRef(ref);
  if (!parsed) return isImageRef(ref) ? null : ref;
  try {
    return await context.storage.get<string>(imageStorageKey(parsed.taskId, parsed.imageId));
  } catch (error) {
    console.warn('[sapwiki] image load failed', ref, error);
    return null;
  }
}

export async function deleteImage(context: IAppContext, ref: string): Promise<void> {
  const parsed = parseImageRef(ref);
  if (!parsed) return;
  try {
    // The storage proxy has no delete API; an empty placeholder keeps the key
    // out of normal reads while still allowing future cleanup tooling.
    await context.storage.save(imageStorageKey(parsed.taskId, parsed.imageId), '', IMAGE_VERSION);
  } catch (error) {
    console.warn('[sapwiki] image delete failed', ref, error);
  }
}

/** Move legacy base64 images out of the task record into individual storage keys. */
export async function migrateTaskImages(
  context: IAppContext,
  tasks: Task[]
): Promise<{ tasks: Task[]; changed: boolean }> {
  let changed = false;
  const next: Task[] = [];

  for (const task of tasks) {
    const source = [...(task.images ?? [])];
    if (task.imageData && !source.includes(task.imageData)) {
      source.push(task.imageData);
    }

    const refs: string[] = [];
    for (const item of source) {
      if (!item) continue;
      if (isImageRef(item)) {
        refs.push(item);
        continue;
      }
      if (item.startsWith('data:')) {
        try {
          refs.push(await saveImage(context, task.id, item));
          changed = true;
        } catch (error) {
          console.warn('[sapwiki] legacy image migration failed', error);
          refs.push(item);
        }
        continue;
      }
      refs.push(item);
    }

    if (task.imageData !== undefined) changed = true;
    if ((task.images?.length ?? 0) !== refs.length) changed = true;

    next.push({ ...task, images: refs, imageData: undefined });
  }

  return { tasks: next, changed };
}

export async function resolveTaskImages(
  context: IAppContext,
  tasks: Task[]
): Promise<Map<string, string>> {
  const refs = new Set<string>();
  for (const task of tasks) {
    for (const ref of task.images ?? []) {
      if (isImageRef(ref)) refs.add(ref);
    }
  }

  const resolved = new Map<string, string>();
  for (const ref of refs) {
    const data = await loadImage(context, ref);
    if (data) resolved.set(ref, data);
  }
  return resolved;
}
