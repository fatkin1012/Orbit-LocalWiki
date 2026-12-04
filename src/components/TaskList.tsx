import React, { useEffect, useRef, useState } from 'react';
import { Task } from '../types';
import ViewportOverlay from './ViewportOverlay';

type Props = {
  tasks: Task[];
  query?: string;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onOpenViewer?: (taskId: string, images: string[], index: number, title?: string) => void;
};

type PendingDelete =
  | { kind: 'task'; taskId: string; title: string }
  | { kind: 'image'; taskId: string; index: number; src: string; title: string };

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const highlightText = (text: string, query: string): React.ReactNode => {
  const needle = query.trim();
  if (!needle || !text) return text;

  const pattern = new RegExp(`(${escapeRegExp(needle)})`, 'gi');
  return text.split(pattern).map((piece, index) =>
    piece.toLowerCase() === needle.toLowerCase() ? (
      <mark className="search-hit" key={`hit-${index}`}>
        {piece}
      </mark>
    ) : (
      <React.Fragment key={`text-${index}`}>{piece}</React.Fragment>
    )
  );
};

const getImages = (task: Task | undefined): string[] => {
  if (!task) return [];
  const imgs = (task as any).images;
  if (Array.isArray(imgs) && imgs.length) return imgs;
  return task.imageData ? [task.imageData] : [];
};

const TaskList = ({ tasks, query = '', onDelete, onUpdate, onOpenViewer }: Props) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [pendingDelete, setPendingDelete] = useState<PendingDelete | null>(null);
  const imageInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const isSearching = Boolean(query.trim());

  useEffect(() => {
    if (!pendingDelete) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPendingDelete(null);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingDelete]);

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

  const handleAddImages = async (taskId: string, files: File[]) => {
    if (!files.length) return;
    try {
      const arr = files.filter((f) => f.type.startsWith('image/'));
      if (!arr.length) return;
      const data = await Promise.all(arr.map((f) => readFileAsDataURL(f)));
      const task = tasks.find((t) => t.id === taskId);
      onUpdate(taskId, { images: [...getImages(task), ...data] });
    } catch (err) {
      console.error('failed to add images', err);
    }
  };

  const handleRemoveImage = (taskId: string, idx: number) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;
    const updated = getImages(task).filter((_, i) => i !== idx);
    if (updated.length) {
      onUpdate(taskId, { images: updated });
    } else {
      onUpdate(taskId, { images: [], imageData: undefined });
    }
  };

  const confirmPendingDelete = () => {
    if (!pendingDelete) return;

    if (pendingDelete.kind === 'task') {
      onDelete(pendingDelete.taskId);
    } else {
      handleRemoveImage(pendingDelete.taskId, pendingDelete.index);
    }

    setPendingDelete(null);
  };

  const invokeOpenViewer = (taskId: string, images: string[], index: number, title?: string) => {
    if (typeof onOpenViewer === 'function') {
      onOpenViewer(taskId, images, index, title);
      return;
    }
    if (typeof (TaskList as any).openViewerCallback === 'function') {
      (TaskList as any).openViewerCallback(taskId, images, index, title);
    }
    try {
      const ev = new CustomEvent('sapwiki:openViewer', { detail: { taskId, images, index, title } });
      window.dispatchEvent(ev);
    } catch (err) {
      // ignore
    }
  };

  if (!tasks.length) {
    return (
      <div className="empty card">
        <h3>No entries yet</h3>
        <p className="muted">Add a new entry or import from your legacy backup.</p>
      </div>
    );
  }

  return (
    <>
      <div className="task-grid">
        {tasks.map((task) => (
          <article className="card task-card" key={task.id}>
            <header className="task-header">
              <div>
                <div className="eyebrow">{new Date(task.createdAt).toLocaleString()}</div>
                <h3>{isSearching ? highlightText(task.title, query) : task.title}</h3>
                <div className="tags">
                  {editingId === task.id ? (
                    <>
                      <input
                        className="edit-tcodes-input"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        placeholder="SE16, MM03"
                      />
                      <div className="edit-actions">
                        <button
                          type="button"
                          className="ghost small"
                          onClick={() => {
                            const parsed = editingText
                              .split(',')
                              .map((c) => c.trim())
                              .filter(Boolean);
                            onUpdate(task.id, { tCodes: parsed, tCode: '' });
                            setEditingId(null);
                          }}
                        >
                          Save
                        </button>
                        <button type="button" className="ghost small" onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {task.tCode ? (
                        <span className="pill">
                          {isSearching ? highlightText(task.tCode, query) : task.tCode}
                        </span>
                      ) : null}
                      {task.tCodes?.map((code) => (
                        <span key={`${task.id}-${code}`} className="pill">
                          {isSearching ? highlightText(code, query) : code}
                        </span>
                      ))}
                      <button
                        type="button"
                        className="ghost small"
                        onClick={() => {
                          const start = [...(Array.isArray(task.tCodes) ? task.tCodes : [])];
                          if (task.tCode && !start.includes(task.tCode)) start.unshift(task.tCode);
                          setEditingText(start.join(', '));
                          setEditingId(task.id);
                        }}
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
              </div>
              <button
                className="ghost"
                onClick={() => setPendingDelete({ kind: 'task', taskId: task.id, title: task.title })}
              >
                Delete
              </button>
            </header>

            {isSearching ? (
              <>
                <div className="field">
                  <label>Description</label>
                  <div className="notes-readonly">
                    {task.requirement?.trim() ? (
                      highlightText(task.requirement, query)
                    ) : (
                      <span className="muted">(empty)</span>
                    )}
                  </div>
                </div>

                <div className="field notes-field">
                  <label>Steps / Notes</label>
                  <div className="notes-readonly notes-readonly-tall">
                    {task.steps?.trim() ? (
                      highlightText(task.steps, query)
                    ) : (
                      <span className="muted">(empty)</span>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label>Description</label>
                  <textarea
                    defaultValue={task.requirement}
                    onBlur={(e) => onUpdate(task.id, { requirement: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="field notes-field">
                  <label>Steps / Notes</label>
                  <textarea
                    className="notes-input"
                    defaultValue={task.steps}
                    onBlur={(e) => onUpdate(task.id, { steps: e.target.value })}
                  />
                </div>
              </>
            )}

            {(() => {
              const imgs = getImages(task);
              return (
                <div className="field images">
                  <div className="images-head">
                    <span className="images-label">Image(s)</span>
                    <button
                      type="button"
                      className="ghost small"
                      onClick={() => imageInputRefs.current[task.id]?.click()}
                    >
                      Add Image
                    </button>
                  </div>

                  <input
                    ref={(el) => {
                      imageInputRefs.current[task.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const files = e.target.files ? Array.from(e.target.files) : [];
                      e.target.value = '';
                      void handleAddImages(task.id, files);
                    }}
                  />

                  {imgs.length ? (
                    <div className="image-row">
                      {imgs.map((src, idx) => (
                        <div
                          className="attach-preview"
                          key={`${task.id}-img-${idx}`}
                          onClick={() => invokeOpenViewer(task.id, imgs, idx, task.title)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              invokeOpenViewer(task.id, imgs, idx, task.title);
                            }
                          }}
                        >
                          <img
                            src={src}
                            alt={`${task.title} ${idx + 1}`}
                            className="preview clickable"
                          />
                          <button
                            type="button"
                            className="remove"
                            aria-label="Delete image"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPendingDelete({
                                kind: 'image',
                                taskId: task.id,
                                index: idx,
                                src,
                                title: task.title
                              });
                            }}
                          >
                            −
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })()}
          </article>
        ))}
      </div>

      {pendingDelete && (
        <ViewportOverlay
          className="confirm-overlay"
          labelledBy="sapwiki-confirm-title"
          onBackdrop={() => setPendingDelete(null)}
        >
          <div className="confirm-dialog">
            <h3 id="sapwiki-confirm-title">
              {pendingDelete.kind === 'task' ? 'Delete this entry?' : 'Delete this image?'}
            </h3>

            {pendingDelete.kind === 'task' ? (
              <p>
                「{pendingDelete.title}」及其圖片將會被永久刪除，無法復原。
              </p>
            ) : (
              <>
                <p>
                  「{pendingDelete.title}」的第 {pendingDelete.index + 1} 張圖片將會被永久刪除，無法復原。
                </p>
                <img className="confirm-thumb" src={pendingDelete.src} alt="Image pending deletion" />
              </>
            )}

            <div className="confirm-actions">
              <button type="button" className="ghost" onClick={() => setPendingDelete(null)}>
                取消
              </button>
              <button type="button" className="danger" onClick={confirmPendingDelete}>
                刪除
              </button>
            </div>
          </div>
        </ViewportOverlay>
      )}
    </>
  );
};

export default TaskList;
