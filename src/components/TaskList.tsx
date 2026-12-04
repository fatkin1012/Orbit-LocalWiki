import React from 'react';
import { Task } from '../types';
import TaskCard from './TaskCard';
import type { TaskCardMode } from './TaskCard';

type Props = {
  tasks: Task[];
  mode: TaskCardMode;
  query: string;
  resolveImage: (ref: string) => string;
  onUpdate: (id: string, updater: (task: Task) => Task) => void;
  onDeleteTask: (task: Task) => void;
  onDeleteImage: (task: Task, ref: string) => void;
  onRestore: (id: string) => void;
  onPin: (id: string) => void;
  onArchive: (id: string) => void;
  onTagClick: (tag: string) => void;
  onOpenViewer: (taskId: string, images: string[], index: number, title: string) => void;
  onAddImages: (taskId: string, dataUrls: string[]) => Promise<void>;
  onRemoveImage: (taskId: string, ref: string) => Promise<void>;
};

export default function TaskList(props: Props) {
  const { tasks, mode, query } = props;

  if (!tasks.length) {
    const message = query.trim()
      ? 'No entries match this search.'
      : mode === 'trash'
      ? 'Trash is empty.'
      : mode === 'archived'
      ? 'No archived entries.'
      : 'Add a new entry or import from your legacy backup.';

    return (
      <div className="empty card">
        <h3>{query.trim() ? 'No results' : mode === 'trash' ? 'Trash' : 'No entries yet'}</h3>
        <p className="muted">{message}</p>
      </div>
    );
  }

  return (
    <div className="task-grid">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} mode={mode} query={query} {...props} />
      ))}
    </div>
  );
}
