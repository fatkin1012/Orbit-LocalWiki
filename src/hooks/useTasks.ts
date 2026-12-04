import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IAppContext } from '@toolbox/sdk';
import { saveTasks, restoreTasks } from '../storage';
import { deleteImage, migrateTaskImages, saveImage } from '../imageStore';
import { Task, TaskListSchema, TASK_COUNT_CHANGED, TRASH_RETENTION_MS } from '../types';

const createTask = (input: Partial<Task> & { title: string }): Task => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `task-${Date.now()}`,
  title: input.title.trim(),
  requirement: input.requirement ?? '',
  steps: input.steps ?? '',
  tCode: input.tCode ?? '',
  tCodes: input.tCodes ?? [],
  tags: input.tags ?? [],
  pinned: input.pinned ?? false,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  archivedAt: input.archivedAt ?? null,
  deletedAt: input.deletedAt ?? null,
  images: input.images ?? [],
  imageData: input.imageData,
});

export const useTasks = (context: IAppContext) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const firstPersistSkipped = useRef(false);

  useEffect(() => {
    let active = true;

    (async () => {
      const restored = await restoreTasks(context);
      const { tasks: migrated, changed: imagesMigrated } = await migrateTaskImages(context, restored);
      const now = Date.now();

      const kept: Task[] = [];
      let purged = false;
      for (const task of migrated) {
        if (task.deletedAt && now - task.deletedAt >= TRASH_RETENTION_MS) {
          purged = true;
          await Promise.all((task.images ?? []).map((ref) => deleteImage(context, ref)));
          continue;
        }
        kept.push(task);
      }

      if (!active) return;
      setTasks(kept);
      setHydrated(true);
      if (imagesMigrated || purged) {
        void saveTasks(context, kept);
      }
    })();

    return () => {
      active = false;
    };
  }, [context]);

  useEffect(() => {
    if (!hydrated) return;
    if (!firstPersistSkipped.current) {
      firstPersistSkipped.current = true;
      return;
    }
    void saveTasks(context, tasks);
    context.eventBus.emit(TASK_COUNT_CHANGED, {
      count: tasks.filter((task) => !task.deletedAt && !task.archivedAt).length
    });
  }, [context, hydrated, tasks]);

  const addTask = useCallback(
    async (input: Partial<Task> & { title: string }) => {
      const task = createTask(input);
      try {
        const refs: string[] = [];
        for (const dataUrl of input.images ?? []) {
          refs.push(await saveImage(context, task.id, dataUrl));
        }
        task.images = refs;
        task.imageData = undefined;
      } catch (error) {
        console.error('[sapwiki] failed to store images for new entry', error);
      }
      setTasks((prev) => [...prev, task]);
    },
    [context]
  );

  const updateTask = useCallback((id: string, updater: (task: Task) => Task) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...updater(task), updatedAt: Date.now() } : task
      )
    );
  }, []);

  const removeTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, deletedAt: Date.now(), updatedAt: Date.now() } : task
      )
    );
  }, []);

  const restoreTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, deletedAt: null, updatedAt: Date.now() } : task
      )
    );
  }, []);

  const purgeTask = useCallback(
    async (id: string) => {
      const target = tasks.find((task) => task.id === id);
      if (target) {
        await Promise.all((target.images ?? []).map((ref) => deleteImage(context, ref)));
      }
      setTasks((prev) => prev.filter((task) => task.id !== id));
    },
    [context, tasks]
  );

  const emptyTrash = useCallback(async () => {
    const deleted = tasks.filter((task) => task.deletedAt);
    for (const task of deleted) {
      await Promise.all((task.images ?? []).map((ref) => deleteImage(context, ref)));
    }
    setTasks((prev) => prev.filter((task) => !task.deletedAt));
  }, [context, tasks]);

  const togglePin = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, pinned: !task.pinned, updatedAt: Date.now() } : task
      )
    );
  }, []);

  const toggleArchive = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              archivedAt: task.archivedAt ? null : Date.now(),
              updatedAt: Date.now()
            }
          : task
      )
    );
  }, []);

  const addImages = useCallback(
    async (taskId: string, dataUrls: string[]) => {
      if (!dataUrls.length) return;
      try {
        const refs: string[] = [];
        for (const dataUrl of dataUrls) {
          refs.push(await saveImage(context, taskId, dataUrl));
        }
        updateTask(taskId, (task) => ({ ...task, images: [...(task.images ?? []), ...refs] }));
      } catch (error) {
        console.error('[sapwiki] failed to add images', error);
      }
    },
    [context, updateTask]
  );

  const removeImage = useCallback(
    async (taskId: string, ref: string) => {
      updateTask(taskId, (task) => ({
        ...task,
        images: (task.images ?? []).filter((item) => item !== ref)
      }));
      await deleteImage(context, ref);
    },
    [context, updateTask]
  );

  const replaceTasks = useCallback(
    async (incoming: Task[], mode: 'merge' | 'replace') => {
      const parsed = TaskListSchema.safeParse(incoming);
      if (!parsed.success) return { added: 0, replaced: 0, total: 0 };

      const migrated = await migrateTaskImages(context, parsed.data);
      let next: Task[];

      if (mode === 'replace') {
        next = migrated.tasks;
      } else {
        const byId = new Map(tasks.map((task) => [task.id, task]));
        migrated.tasks.forEach((task) => byId.set(task.id, task));
        next = Array.from(byId.values());
      }

      setTasks(next);
      return {
        added: Math.max(0, next.length - tasks.length),
        replaced: migrated.tasks.length,
        total: next.length
      };
    },
    [context, tasks]
  );

  const stats = useMemo(
    () => ({
      total: tasks.filter((task) => !task.deletedAt && !task.archivedAt).length,
      archived: tasks.filter((task) => !task.deletedAt && task.archivedAt).length,
      trash: tasks.filter((task) => task.deletedAt).length,
      tags: Array.from(
        new Set(
          tasks
            .filter((task) => !task.deletedAt && !task.archivedAt)
            .flatMap((task) => task.tags ?? [])
        )
      ).sort((a, b) => a.localeCompare(b))
    }),
    [tasks]
  );

  return {
    tasks,
    hydrated,
    addTask,
    updateTask,
    removeTask,
    restoreTask,
    purgeTask,
    emptyTrash,
    togglePin,
    toggleArchive,
    addImages,
    removeImage,
    replaceTasks,
    stats
  };
};
