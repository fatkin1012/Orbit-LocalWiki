import React, { useEffect, useRef, useState } from 'react';
import { Task } from '../types';
import { highlightText } from '../highlight';
import { renderMarkdown } from '../markdown';
import ConfirmDialog from './ConfirmDialog';

export type TaskCardMode = 'active' | 'archived' | 'trash';

type Props = {
  task: Task;
  mode: TaskCardMode;
  query: string;
  resolveImage: (ref: string) => string;
  onUpdate: (id: string, updater: (task: Task) => Task) => void;
  onDelete: (id: string) => void;
  onRestore: (id: string) => void;
  onPurge: (id: string) => void;
  onPin: (id: string) => void;
  onArchive: (id: string) => void;
  onTagClick: (tag: string) => void;
  onOpenViewer: (taskId: string, images: string[], index: number, title: string) => void;
  onAddImages: (taskId: string, dataUrls: string[]) => Promise<void>;
  onRemoveImage: (taskId: string, ref: string) => Promise<void>;
};

type PendingDelete = { kind: 'task' } | { kind: 'image'; ref: string };

const readFileAsDataURL = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('invalid file result'));
    };
    reader.onerror = () => reject(new Error('file read error'));
    reader.readAsDataURL(file);
  });

const imageSrc = (ref: string, resolveImage: (value: string) => string) =>
  ref.startsWith('data:') ? ref : resolveImage(ref);

const formatDate = (value?: number | null) =>
  value ? new Date(value).toLocaleString() : '';

export default function TaskCard({
  task,
  mode,
  query,
  resolveImage,
  onUpdate,
  onDelete,
  onRestore,
  onPurge,
  onPin,
  onArchive,
  onTagClick,
  onOpenViewer,
  onAddImages,
  onRemoveImage
}: Props) {
  const readOnly = mode !== 'active' || Boolean(query.trim());
  const [requirement, setRequirement] = useState(task.requirement ?? '');
  const [steps, setSteps] = useState(task.steps ?? '');
  const [status, setStatus] = useState<'idle' | 'pending' | 'saved'>('idle');
  const [preview, setPreview] = useState(false);
  const [editingTags, setEditingTags] = useState(false);
  const [tagsDraft, setTagsDraft] = useState((task.tags ?? []).join(', '));
  const [editingCodes, setEditingCodes] = useState(false);
  const [codesDraft, setCodesDraft] = useState('');
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const [notice, setNotice] = useState('');
  const focusRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (focusRef.current) return;
    setRequirement(task.requirement ?? '');
    setSteps(task.steps ?? '');
  }, [task.id, task.requirement, task.steps]);

  useEffect(() => {
    if (requirement === (task.requirement ?? '') && steps === (task.steps ?? '')) {
      return;
    }

    setStatus('pending');
    const handle = window.setTimeout(() => {
      onUpdate(task.id, (current) => ({ ...current, requirement, steps }));
      setStatus('saved');
      window.setTimeout(() => setStatus((value) => (value === 'saved' ? 'idle' : value)), 1400);
    }, 700);

    return () => window.clearTimeout(handle);
  }, [requirement, steps, task.id, task.requirement, task.steps, onUpdate]);

  useEffect(() => {
    if (!notice) return;
    const handle = window.setTimeout(() => setNotice(''), 1800);
    return () => window.clearTimeout(handle);
  }, [notice]);

  const imgs = task.images ?? [];
  const resolved = imgs.map((ref) => imageSrc(ref, resolveImage));

  const addFiles = async (files: File[]) => {
    const imageFiles = files.filter((file) => file.type.startsWith('image/'));
    if (!imageFiles.length) return;
    try {
      const dataUrls = await Promise.all(imageFiles.map(readFileAsDataURL));
      await onAddImages(task.id, dataUrls);
    } catch (error) {
      console.error('[sapwiki] add images failed', error);
      setNotice('Failed to add image');
    }
  };

  const copyImage = async (src: string) => {
    try {
      const blob = await (await fetch(src)).blob();
      const ClipboardItemCtor = (window as any).ClipboardItem;
      if (!ClipboardItemCtor || !navigator.clipboard?.write) throw new Error('clipboard unavailable');
      await navigator.clipboard.write([new ClipboardItemCtor({ [blob.type || 'image/png']: blob })]);
      setNotice('Image copied');
    } catch (error) {
      console.warn('[sapwiki] copy image failed', error);
      setNotice('Copy not supported');
    }
  };

  const downloadImage = (src: string, index: number) => {
    const link = document.createElement('a');
    link.href = src;
    link.download = `${task.title.replace(/[^\w.-]+/g, '_') || 'image'}-${index + 1}.png`;
    link.click();
  };

  const copyMarkdown = async () => {
    const lines = [
      `# ${task.title}`,
      task.tags?.length ? `Tags: ${task.tags.join(', ')}` : '',
      task.tCodes?.length ? `T-Codes: ${task.tCodes.join(', ')}` : task.tCode ? `T-Code: ${task.tCode}` : '',
      '',
      '## Description',
      requirement || '',
      '',
      '## Steps',
      steps || ''
    ].filter((line, index, all) => line || all[index - 1] !== '');
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setNotice('Markdown copied');
    } catch (error) {
      console.error('[sapwiki] copy markdown failed', error);
      setNotice('Copy failed');
    }
  };

  const saveTags = () => {
    const tags = tagsDraft
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    onUpdate(task.id, (current) => ({ ...current, tags }));
    setEditingTags(false);
  };

  const startEditingCodes = () => {
    const start = [...(task.tCodes ?? [])];
    if (task.tCode && !start.includes(task.tCode)) start.unshift(task.tCode);
    setCodesDraft(start.join(', '));
    setEditingCodes(true);
  };

  const saveCodes = () => {
    const codes = codesDraft
      .split(',')
      .map((code) => code.trim())
      .filter(Boolean);
    onUpdate(task.id, (current) => ({ ...current, tCodes: codes, tCode: '' }));
    setEditingCodes(false);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'image') {
      await onRemoveImage(task.id, pendingDelete.ref);
    } else if (mode === 'trash') {
      onPurge(task.id);
    } else {
      onDelete(task.id);
    }
    setPendingDelete(null);
  };

  const updatedLabel = formatDate(task.updatedAt ?? task.createdAt);

  return (
    <article className={`card task-card ${task.pinned ? 'is-pinned' : ''} ${mode !== 'active' ? 'is-readonly' : ''}`}>
      <header className="task-header">
        <div>
          <div className="eyebrow">
            {formatDate(task.createdAt)}
            {task.updatedAt && task.updatedAt !== task.createdAt ? ` · updated ${updatedLabel}` : ''}
          </div>
          <h3>{query.trim() ? highlightText(task.title, query) : task.title}</h3>

          <div className="tags">
            {task.tCode ? (
              <span className="pill">{query.trim() ? highlightText(task.tCode, query) : task.tCode}</span>
            ) : null}

            {(task.tCodes ?? []).map((code) => (
              <span key={`${task.id}-${code}`} className="pill">
                {query.trim() ? highlightText(code, query) : code}
              </span>
            ))}

            {editingCodes ? (
              <>
                <input
                  className="edit-tcodes-input"
                  value={codesDraft}
                  onChange={(event) => setCodesDraft(event.target.value)}
                  placeholder="SE16, MM03"
                />
                <div className="edit-actions">
                  <button type="button" className="ghost small" onClick={saveCodes}>Save</button>
                  <button type="button" className="ghost small" onClick={() => setEditingCodes(false)}>Cancel</button>
                </div>
              </>
            ) : (
              mode === 'active' && (
                <button type="button" className="ghost small" onClick={startEditingCodes}>
                  Edit T-Codes
                </button>
              )
            )}

            {(task.tags ?? []).map((tag) => (
              <button
                type="button"
                key={`${task.id}-tag-${tag}`}
                className="pill pill-tag"
                onClick={() => onTagClick(tag)}
                title="Filter by this tag"
              >
                #{query.trim() ? highlightText(tag, query) : tag}
              </button>
            ))}

            {editingTags ? (
              <>
                <input
                  className="edit-tcodes-input"
                  value={tagsDraft}
                  onChange={(event) => setTagsDraft(event.target.value)}
                  placeholder="sap, printer, network"
                />
                <div className="edit-actions">
                  <button type="button" className="ghost small" onClick={saveTags}>Save</button>
                  <button type="button" className="ghost small" onClick={() => setEditingTags(false)}>Cancel</button>
                </div>
              </>
            ) : (
              mode === 'active' && (
                <button
                  type="button"
                  className="ghost small"
                  onClick={() => {
                    setTagsDraft((task.tags ?? []).join(', '));
                    setEditingTags(true);
                  }}
                >
                  {task.tags?.length ? 'Edit tags' : 'Add tags'}
                </button>
              )
            )}
          </div>
        </div>

        <div className="task-actions">
          {mode === 'trash' ? (
            <>
              <button type="button" className="ghost small" onClick={() => onRestore(task.id)}>Restore</button>
              <button type="button" className="ghost small" onClick={() => setPendingDelete({ kind: 'task' })}>Delete forever</button>
            </>
          ) : (
            <>
              {mode === 'active' && (
                <button
                  type="button"
                  className={`ghost small ${task.pinned ? 'active' : ''}`}
                  onClick={() => onPin(task.id)}
                  title={task.pinned ? 'Unpin' : 'Pin'}
                >
                  {task.pinned ? 'Unpin' : 'Pin'}
                </button>
              )}
              <button type="button" className="ghost small" onClick={copyMarkdown} title="Copy as Markdown">MD</button>
              <button type="button" className="ghost small" onClick={() => onArchive(task.id)}>
                {mode === 'archived' ? 'Unarchive' : 'Archive'}
              </button>
              <button type="button" className="ghost small" onClick={() => setPendingDelete({ kind: 'task' })}>
                Delete
              </button>
            </>
          )}
        </div>
      </header>

      <div className="field">
        <label>Description</label>
        {readOnly ? (
          <div className="notes-readonly">
            {task.requirement?.trim() ? highlightText(task.requirement, query) : <span className="muted">(empty)</span>}
          </div>
        ) : (
          <textarea
            value={requirement}
            onChange={(event) => setRequirement(event.target.value)}
            onFocus={() => { focusRef.current = true; }}
            onBlur={() => { focusRef.current = false; }}
            rows={3}
          />
        )}
      </div>

      <div className="field notes-field">
        <div className="field-head">
          <label>Steps / Notes</label>
          {mode === 'active' && !query.trim() && (
            <button type="button" className="ghost small" onClick={() => setPreview((value) => !value)}>
              {preview ? 'Edit' : 'Preview'}
            </button>
          )}
        </div>
        {readOnly ? (
          <div className="notes-readonly notes-readonly-tall">
            {task.steps?.trim() ? highlightText(task.steps, query) : <span className="muted">(empty)</span>}
          </div>
        ) : preview ? (
          <div className="notes-readonly notes-readonly-tall markdown-wrap">{renderMarkdown(steps)}</div>
        ) : (
          <textarea
            className="notes-input"
            value={steps}
            onChange={(event) => setSteps(event.target.value)}
            onFocus={() => { focusRef.current = true; }}
            onBlur={() => { focusRef.current = false; }}
            placeholder="Supports Markdown: **bold**, `code`, - lists, - [ ] tasks"
          />
        )}
      </div>

      <div
        className="field images"
        onPaste={(event) => {
          const files = Array.from(event.clipboardData?.files ?? []).filter((file) => file.type.startsWith('image/'));
          if (files.length) {
            event.preventDefault();
            void addFiles(files);
          }
        }}
        onDragOver={(event) => { if (mode === 'active') event.preventDefault(); }}
        onDrop={(event) => {
          if (mode !== 'active') return;
          event.preventDefault();
          const files = Array.from(event.dataTransfer.files).filter((file) => file.type.startsWith('image/'));
          if (files.length) void addFiles(files);
        }}
      >
        <div className="images-head">
          <span className="images-label">Image(s)</span>
          {mode === 'active' && (
            <button type="button" className="ghost small" onClick={() => fileInputRef.current?.click()}>
              Add Image
            </button>
          )}
          {mode === 'active' && <span className="muted small-text">or paste / drop</span>}
        </div>

        {mode === 'active' && (
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            style={{ display: 'none' }}
            onChange={(event) => {
              const files = Array.from(event.target.files ?? []);
              event.target.value = '';
              void addFiles(files);
            }}
          />
        )}

        {resolved.length ? (
          <div className="image-row">
            {imgs.map((ref, index) => (
              <div className="attach-preview" key={`${task.id}-img-${index}`}>
                <img
                  src={resolved[index]}
                  alt={`${task.title} ${index + 1}`}
                  className="preview clickable"
                  loading="lazy"
                  decoding="async"
                  onClick={() => {
                    const openable = resolved.filter(Boolean);
                    if (!openable.length) return;
                    onOpenViewer(task.id, openable, Math.min(index, openable.length - 1), task.title);
                  }}
                />
                <div className="image-actions">
                  <button type="button" aria-label="Download image" onClick={() => downloadImage(resolved[index], index)}>
                    ↓
                  </button>
                  <button type="button" aria-label="Copy image" onClick={() => void copyImage(resolved[index])}>
                    ⧉
                  </button>
                  {mode === 'active' && (
                    <button
                      type="button"
                      aria-label="Delete image"
                      onClick={() => setPendingDelete({ kind: 'image', ref })}
                    >
                      −
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="attach-hint">No images</div>
        )}
      </div>

      <div className="card-foot">
        <span className={`save-status ${status}`}>
          {status === 'pending' ? 'Saving…' : status === 'saved' ? 'Saved' : ''}
        </span>
        {notice ? <span className="notice">{notice}</span> : null}
      </div>

      {pendingDelete && (
        <ConfirmDialog
          title={pendingDelete.kind === 'image' ? 'Delete this image?' : mode === 'trash' ? 'Delete forever?' : 'Move to trash?'}
          onClose={() => setPendingDelete(null)}
          actions={[
            { label: 'Cancel', variant: 'ghost', onClick: () => setPendingDelete(null) },
            {
              label: pendingDelete.kind === 'image' ? 'Delete image' : mode === 'trash' ? 'Delete forever' : 'Move to trash',
              variant: 'danger',
              onClick: confirmDelete
            }
          ]}
        >
          {pendingDelete.kind === 'image' ? (
            <p>The selected image will be permanently deleted.</p>
          ) : mode === 'trash' ? (
            <p>This entry will be permanently deleted. This cannot be undone.</p>
          ) : (
            <p>
              「{task.title}」will be moved to trash and kept for 7 days.
            </p>
          )}
        </ConfirmDialog>
      )}
    </article>
  );
}
