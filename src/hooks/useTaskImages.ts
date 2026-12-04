import { useEffect, useRef, useState } from 'react';
import { IAppContext } from '@toolbox/sdk';
import { loadImage } from '../imageStore';
import { IMAGE_REF_PREFIX, Task } from '../types';

/**
 * Resolves image references (`orbit-img:...`) into data URLs and keeps a cache
 * so cards can render without awaiting on every render.
 */
export function useTaskImages(context: IAppContext, tasks: Task[]) {
  const cacheRef = useRef<Map<string, string>>(new Map());
  const [, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    const refs = new Set<string>();

    tasks.forEach((task) => {
      (task.images ?? []).forEach((ref) => {
        if (ref.startsWith(IMAGE_REF_PREFIX)) refs.add(ref);
      });
    });

    for (const key of Array.from(cacheRef.current.keys())) {
      if (!refs.has(key)) cacheRef.current.delete(key);
    }

    const missing = Array.from(refs).filter((ref) => !cacheRef.current.has(ref));
    if (!missing.length) return;

    void (async () => {
      let changed = false;
      for (const ref of missing) {
        const data = await loadImage(context, ref);
        if (!active) return;
        if (data) {
          cacheRef.current.set(ref, data);
          changed = true;
        }
      }
      if (active && changed) setTick((value) => value + 1);
    })();

    return () => {
      active = false;
    };
  }, [context, tasks]);

  return (ref: string) => cacheRef.current.get(ref) ?? '';
}
