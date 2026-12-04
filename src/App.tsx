import React, { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { IAppContext } from '@toolbox/sdk';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import PictureViewer from './components/PictureViewer';
import ConfirmDialog from './components/ConfirmDialog';
import type { TaskCardMode } from './components/TaskCard';
import { useTasks } from './hooks/useTasks';
import { useTaskImages } from './hooks/useTaskImages';
import { Task } from './types';
import { coerceTasksFromUnknown, loadTasksBackup, saveTasksBackup } from './storage';
import { resolveTaskImages } from './imageStore';
import { countMatches } from './highlight';

type Props = {
  context: IAppContext;
};

type SortMode = 'updated' | 'created' | 'title';

const sortLabels: Record<SortMode, string> = {
  updated: 'Recently updated',
  created: 'Newest first',
  title: 'Title A–Z'
};

const App = ({ context }: Props) => {
  const {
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
  } = useTasks(context);

  const [query, setQuery] = useState('');
  const [view, setView] = useState<TaskCardMode>('active');
  const [sortMode, setSortMode] = useState<SortMode>('updated');
  const [activeTag, setActiveTag] = useState('');
  const [toast, setToast] = useState('');
  const [importState, setImportState] = useState<{ tasks: Task[]; source: string } | null>(null);
  const [backupConfirm, setBackupConfirm] = useState<Task[] | null>(null);
  const [pendingDelete, setPendingDelete] = useState<
    { task: Task; kind: 'task' } | { task: Task; kind: 'image'; ref: string } | null
  >(null);

  const [viewer, setViewer] = useState<{
    taskId: string;
    images: string[];
    index: number;
    title: string;
  } | null>(null);

  const appRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const markIndexRef = useRef(-1);

  const resolveImage = useTaskImages(context, tasks);

  const viewTasks = useMemo(
    () =>
      tasks.filter((task) => {
        if (view === 'active') return !task.deletedAt && !task.archivedAt;
        if (view === 'archived') return !task.deletedAt && Boolean(task.archivedAt);
        return Boolean(task.deletedAt);
      }),
    [tasks, view]
  );

  const tagTasks = useMemo(
    () => (activeTag ? viewTasks.filter((task) => (task.tags ?? []).includes(activeTag)) : viewTasks),
    [activeTag, viewTasks]
  );

  const visibleTasks = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? tagTasks.filter((task) =>
          [
            task.title,
            task.requirement ?? '',
            task.steps ?? '',
            task.tCode ?? '',
            (task.tCodes ?? []).join(' '),
            (task.tags ?? []).join(' ')
          ]
            .join(' ')
            .toLowerCase()
            .includes(needle)
        )
      : tagTasks;

    return [...filtered].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      if (sortMode === 'title') return a.title.localeCompare(b.title);
      if (sortMode === 'created') return b.createdAt - a.createdAt;
      return (b.updatedAt ?? b.createdAt) - (a.updatedAt ?? a.createdAt);
    });
  }, [activeTag, query, sortMode, tagTasks]);

  const matchCount = useMemo(() => {
    const needle = query.trim();
    if (!needle) return 0;
    return visibleTasks.reduce((total, task) => {
      return (
        total +
        countMatches(task.title, needle) +
        countMatches(task.requirement ?? '', needle) +
        countMatches(task.steps ?? '', needle) +
        countMatches((task.tags ?? []).join(' '), needle) +
        countMatches([task.tCode ?? '', (task.tCodes ?? []).join(' ')].join(' '), needle)
      );
    }, 0);
  }, [query, visibleTasks]);

  useEffect(() => {
    markIndexRef.current = -1;
  }, [query, view, activeTag, sortMode]);

  useEffect(() => {
    if (!toast) return;
    const handle = window.setTimeout(() => setToast(''), 2400);
    return () => window.clearTimeout(handle);
  }, [toast]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'f') {
        event.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const jumpToMatch = (direction: number) => {
    const marks = appRef.current?.querySelectorAll<HTMLElement>('mark.search-hit');
    if (!marks || !marks.length) return;
    markIndexRef.current = (markIndexRef.current + direction + marks.length) % marks.length;
    marks[markIndexRef.current].scrollIntoView({ block: 'center' });
  };

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const { tasks: incoming, ok, source } = coerceTasksFromUnknown(text);
      if (!ok || !incoming.length) {
        setToast('Invalid backup file');
        return;
      }
      setImportState({ tasks: incoming, source });
    } catch (error) {
      console.error('[sapwiki] import failed', error);
      setToast('Import failed');
    }
  };

  const applyImport = async (mode: 'merge' | 'replace') => {
    if (!importState) return;
    await saveTasksBackup(context, tasks);
    const result = await replaceTasks(importState.tasks, mode);
    setImportState(null);
    setView('active');
    setQuery('');
    setToast(`Imported ${result.replaced} entries (${mode})`);
  };

  const handleExport = async () => {
    try {
      const resolved = await resolveTaskImages(context, tasks);
      const exportTasks = tasks.map((task) => ({
        ...task,
        imageData: undefined,
        images: (task.images ?? [])
          .map((ref) => (ref.startsWith('data:') ? ref : resolved.get(ref) ?? ''))
          .filter(Boolean)
      }));

      const blob = new Blob([JSON.stringify(exportTasks, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      const now = new Date();
      const pad = (value: number) => value.toString().padStart(2, '0');
      anchor.download = `LocalWiki_Backup_${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(
        now.getDate()
      )}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}.json`;
      anchor.click();
      URL.revokeObjectURL(url);
      setToast('JSON exported');
    } catch (error) {
      console.error('[sapwiki] export failed', error);
      setToast('Export failed');
    }
  };

  const buildMarkdown = (list: Task[]) =>
    list
      .map((task) => {
        const meta = [
          task.tags?.length ? `Tags: ${task.tags.join(', ')}` : '',
          task.tCodes?.length ? `T-Codes: ${task.tCodes.join(', ')}` : task.tCode ? `T-Code: ${task.tCode}` : '',
          `Updated: ${new Date(task.updatedAt ?? task.createdAt).toLocaleString()}`
        ]
          .filter(Boolean)
          .join('  \n');
        return [
          `# ${task.title}`,
          meta,
          '',
          '## Description',
          task.requirement || '_No description_',
          '',
          '## Steps',
          task.steps || '_No steps_',
          task.images?.length ? `\n_${task.images.length} image(s) attached in the app._` : ''
        ].join('\n');
      })
      .join('\n\n---\n\n');

  const handleExportMarkdown = () => {
    const list = tasks.filter((task) => !task.deletedAt);
    if (!list.length) {
      setToast('Nothing to export');
      return;
    }
    const blob = new Blob([buildMarkdown(list)], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'LocalWiki.md';
    anchor.click();
    URL.revokeObjectURL(url);
    setToast('Markdown exported');
  };

  const handleRestoreBackup = async () => {
    const backup = await loadTasksBackup(context);
    if (!backup) {
      setToast('No backup found');
      return;
    }
    setBackupConfirm(backup);
  };

  const applyBackupRestore = async () => {
    if (!backupConfirm) return;
    await replaceTasks(backupConfirm, 'replace');
    setBackupConfirm(null);
    setView('active');
    setToast('Backup restored');
  };

  const confirmPendingDelete = async () => {
    if (!pendingDelete) return;
    if (pendingDelete.kind === 'image') {
      await removeImage(pendingDelete.task.id, pendingDelete.ref);
    } else if (pendingDelete.task.deletedAt) {
      await purgeTask(pendingDelete.task.id);
    } else {
      removeTask(pendingDelete.task.id);
    }
    setPendingDelete(null);
  };

  const openViewer = (taskId: string, images: string[], index: number, title: string) => {
    if (!images.length) return;
    setViewer({ taskId, images, index, title });
  };

  return (
    <div className="app" data-theme={context.theme} ref={appRef}>
      <header className="hero card">
        <div className="hero-copy">
          <h1>Local wiki</h1>
          <p className="muted">
            Persisted locally with host storage. Import legacy backups, add notes, and keep images with each entry.
          </p>
          <div className="chips">
            <span className={`chip ${hydrated ? 'chip-ok' : 'chip-warn'}`}>
              <span className="dot" /> {hydrated ? 'Ready' : 'Restoring data...'}
            </span>
            <span className="chip soft">{stats.total} entries</span>
            {stats.archived ? <span className="chip soft">{stats.archived} archived</span> : null}
            {stats.trash ? <span className="chip soft">{stats.trash} in trash</span> : null}
          </div>
        </div>

        <div className="hero-actions">
          <button className="ghost" onClick={() => fileInputRef.current?.click()} disabled={!hydrated}>
            Import
          </button>
          <button onClick={handleExport} disabled={!hydrated || !tasks.length}>
            Export JSON
          </button>
          <button className="ghost" onClick={handleExportMarkdown} disabled={!hydrated || !tasks.length}>
            Export MD
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            hidden
            onChange={handleFileSelection}
          />

          <div className="header-search">
            <input
              ref={searchRef}
              aria-label="Search entries"
              className="search-input"
              placeholder="Search title, description, steps, tags, or T-code"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  jumpToMatch(event.shiftKey ? -1 : 1);
                }
              }}
            />
            {query.trim() ? (
              <span className="search-meta">
                {matchCount} match{matchCount === 1 ? '' : 'es'} · Enter / Shift+Enter
              </span>
            ) : null}
          </div>
        </div>
      </header>

      <section className="toolbar card">
        <div className="view-tabs" role="tablist" aria-label="Views">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'active'}
            className={view === 'active' ? 'active' : ''}
            onClick={() => setView('active')}
          >
            Notes <span className="count">{stats.total}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'archived'}
            className={view === 'archived' ? 'active' : ''}
            onClick={() => setView('archived')}
          >
            Archived <span className="count">{stats.archived}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'trash'}
            className={view === 'trash' ? 'active' : ''}
            onClick={() => setView('trash')}
          >
            Trash <span className="count">{stats.trash}</span>
          </button>
        </div>

        <div className="toolbar-right">
          <label className="sort-label">
            Sort
            <select value={sortMode} onChange={(event) => setSortMode(event.target.value as SortMode)}>
              {(Object.keys(sortLabels) as SortMode[]).map((mode) => (
                <option key={mode} value={mode}>
                  {sortLabels[mode]}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="ghost small" onClick={handleRestoreBackup}>
            Restore backup
          </button>

          {view === 'trash' && stats.trash > 0 ? (
            <button type="button" className="ghost small danger-text" onClick={() => void emptyTrash()}>
              Empty trash
            </button>
          ) : null}
        </div>

        {stats.tags.length ? (
          <div className="tag-filter">
            <span className="muted small-text">Tags:</span>
            {activeTag ? (
              <button type="button" className="pill pill-tag active" onClick={() => setActiveTag('')}>
                #{activeTag} ×
              </button>
            ) : (
              stats.tags.slice(0, 12).map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="pill pill-tag"
                  onClick={() => setActiveTag(tag)}
                >
                  #{tag}
                </button>
              ))
            )}
          </div>
        ) : null}
      </section>

      <section className="layout">
        <div className="panel card">
          <div className="panel-header">
            <div>
              <h2>Add an entry</h2>
              <p className="muted">Quickly record SAP cases, solutions, and visuals for future reference.</p>
            </div>
          </div>
          <TaskForm onSubmit={addTask} />
        </div>

        <div className="panel card">
          <div className="panel-header">
            <div>
              <h2>{view === 'trash' ? 'Trash' : view === 'archived' ? 'Archived' : 'Notes'}</h2>
              <p className="muted">
                {query.trim()
                  ? `${matchCount} match${matchCount === 1 ? '' : 'es'} across ${visibleTasks.length} ${
                      visibleTasks.length === 1 ? 'entry' : 'entries'
                    }`
                  : 'Edit inline, keep evidence, and tidy up when complete.'}
              </p>
            </div>
          </div>

          <TaskList
            tasks={visibleTasks}
            mode={view}
            query={query.trim()}
            resolveImage={resolveImage}
            onUpdate={updateTask}
            onDeleteTask={(target) => setPendingDelete({ task: target, kind: 'task' })}
            onDeleteImage={(target, ref) => setPendingDelete({ task: target, kind: 'image', ref })}
            onRestore={restoreTask}
            onPin={togglePin}
            onArchive={toggleArchive}
            onTagClick={(tag) => setActiveTag((current) => (current === tag ? '' : tag))}
            onOpenViewer={openViewer}
            onAddImages={addImages}
            onRemoveImage={removeImage}
          />
        </div>
      </section>

      <PictureViewer
        isOpen={Boolean(viewer)}
        images={viewer?.images ?? []}
        initialIndex={viewer?.index ?? 0}
        title={viewer?.title ?? ''}
        onClose={() => setViewer(null)}
        onSaveAnnotated={async (annotated) => {
          if (!viewer) return;
          await addImages(viewer.taskId, [annotated]);
          setViewer(null);
          setToast('Annotated image saved as a new image');
        }}
      />

      {pendingDelete ? (
        <ConfirmDialog
          title={
            pendingDelete.kind === 'image'
              ? 'Delete this image?'
              : pendingDelete.task.deletedAt
              ? 'Delete forever?'
              : 'Move to trash?'
          }
          onClose={() => setPendingDelete(null)}
          actions={[
            { label: 'Cancel', variant: 'ghost', onClick: () => setPendingDelete(null) },
            {
              label:
                pendingDelete.kind === 'image'
                  ? 'Delete image'
                  : pendingDelete.task.deletedAt
                  ? 'Delete forever'
                  : 'Move to trash',
              variant: 'danger',
              onClick: confirmPendingDelete
            }
          ]}
        >
          {pendingDelete.kind === 'image' ? (
            <p>The selected image will be permanently deleted.</p>
          ) : pendingDelete.task.deletedAt ? (
            <p>This entry will be permanently deleted. This cannot be undone.</p>
          ) : (
            <p>「{pendingDelete.task.title}」will be moved to trash and kept for 7 days.</p>
          )}
        </ConfirmDialog>
      ) : null}

      {importState ? (
        <ConfirmDialog
          title="Import backup"
          onClose={() => setImportState(null)}
          actions={[
            { label: 'Cancel', variant: 'ghost', onClick: () => setImportState(null) },
            { label: 'Merge', variant: 'primary', onClick: () => applyImport('merge') },
            { label: 'Replace all', variant: 'danger', onClick: () => applyImport('replace') }
          ]}
        >
          <p>
            Incoming entries: <strong>{importState.tasks.length}</strong>
          </p>
          <p>
            Existing entries: <strong>{tasks.length}</strong> · Current data will be backed up automatically.
          </p>
          <p className="muted">Merge keeps both sets (same id is overwritten). Replace removes current entries first.</p>
        </ConfirmDialog>
      ) : null}

      {backupConfirm ? (
        <ConfirmDialog
          title="Restore last backup"
          onClose={() => setBackupConfirm(null)}
          actions={[
            { label: 'Cancel', variant: 'ghost', onClick: () => setBackupConfirm(null) },
            { label: 'Restore', variant: 'danger', onClick: applyBackupRestore }
          ]}
        >
          <p>
            This will replace the current {tasks.length} entries with the backup ({backupConfirm.length} entries).
          </p>
        </ConfirmDialog>
      ) : null}

      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
};

export default App;
