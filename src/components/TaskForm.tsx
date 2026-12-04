import React, { FormEvent, useRef, useState } from 'react';
import { Task } from '../types';

type Props = {
  onSubmit: (input: Partial<Task> & { title: string }) => Promise<void> | void;
};

type Template = {
  id: string;
  label: string;
  title: string;
  tags: string;
  requirement: string;
  steps: string;
};

const TEMPLATES: Template[] = [
  {
    id: 'blank',
    label: 'Blank entry',
    title: '',
    tags: '',
    requirement: '',
    steps: ''
  },
  {
    id: 'incident',
    label: 'SAP incident',
    title: '',
    tags: 'incident',
    requirement: 'Symptom:\nImpact:\nEnvironment:',
    steps: '1. Reproduce\n2. Check /n monitoring\n3. Root cause\n4. Fix\n5. Verify'
  },
  {
    id: 'howto',
    label: 'How-to guide',
    title: '',
    tags: 'howto',
    requirement: 'Goal:\nPrerequisites:',
    steps: '1. Step one\n2. Step two\n3. Verify result'
  },
  {
    id: 'meeting',
    label: 'Meeting note',
    title: '',
    tags: 'meeting',
    requirement: 'Attendees:\nAgenda:',
    steps: '- [ ] Action item\n- Decision:\n- Follow-up:'
  }
];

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

export default function TaskForm({ onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [tCodesText, setTCodesText] = useState('');
  const [tagsText, setTagsText] = useState('');
  const [requirement, setRequirement] = useState('');
  const [steps, setSteps] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragCounterRef = useRef(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const addFiles = async (files: File[]) => {
    const imageFiles = files.filter((file) => file.type.startsWith('image/'));
    if (!imageFiles.length) return;
    try {
      const data = await Promise.all(imageFiles.map(readFileAsDataURL));
      setImages((previous) => [...previous, ...data]);
    } catch (error) {
      console.error('failed to add images', error);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    const files = Array.from(event.clipboardData?.files ?? []);
    if (files.length) {
      event.preventDefault();
      void addFiles(files);
    }
  };

  const applyTemplate = (id: string) => {
    const template = TEMPLATES.find((item) => item.id === id);
    if (!template || template.id === 'blank') return;
    setTagsText(template.tags);
    setRequirement(template.requirement);
    setSteps(template.steps);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed || saving) return;

    const tCodes = tCodesText
      .split(',')
      .map((code) => code.trim())
      .filter(Boolean);

    const tags = tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      await onSubmit({
        title: trimmed,
        tCodes,
        tags,
        requirement,
        steps,
        images
      });

      setTitle('');
      setTCodesText('');
      setTagsText('');
      setRequirement('');
      setSteps('');
      setImages([]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Template</label>
        <select
          defaultValue="blank"
          onChange={(event) => {
            applyTemplate(event.target.value);
            event.target.value = 'blank';
          }}
        >
          {TEMPLATES.map((template) => (
            <option key={template.id} value={template.id}>
              {template.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label>Title</label>
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Entry title" />
      </div>

      <div className="form-row">
        <div className="field">
          <label>T-Codes</label>
          <input
            value={tCodesText}
            onChange={(event) => setTCodesText(event.target.value)}
            placeholder="SE16, MM03"
          />
        </div>
        <div className="field">
          <label>Tags</label>
          <input
            value={tagsText}
            onChange={(event) => setTagsText(event.target.value)}
            placeholder="sap, printer"
          />
        </div>
      </div>

      <div className="field">
        <label>Description</label>
        <textarea
          value={requirement}
          onChange={(event) => setRequirement(event.target.value)}
          placeholder="What are we solving?"
        />
      </div>

      <div className="field steps-field">
        <label>Steps (Markdown supported)</label>
        <textarea
          className="steps-input"
          value={steps}
          onChange={(event) => setSteps(event.target.value)}
          placeholder="1. Step one&#10;- [ ] Check item&#10;`code` **bold**"
        />
      </div>

      <div
        className={`field attach-field ${dragging ? 'drag-over' : ''}`}
        onPaste={handlePaste}
        onDragOver={(event) => event.preventDefault()}
        onDragEnter={(event) => {
          event.preventDefault();
          dragCounterRef.current += 1;
          setDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          dragCounterRef.current -= 1;
          if (dragCounterRef.current <= 0) {
            dragCounterRef.current = 0;
            setDragging(false);
          }
        }}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          dragCounterRef.current = 0;
          void addFiles(Array.from(event.dataTransfer.files));
        }}
        tabIndex={0}
      >
        <div className="images-head">
          <span className="images-label">Screenshots (optional)</span>
          <button type="button" className="ghost small" onClick={() => fileInputRef.current?.click()}>
            Add Image
          </button>
          <span className="muted small-text">or paste / drop</span>
        </div>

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

        {images.length ? (
          <div className="attach-previews">
            {images.map((src, index) => (
              <div className="attach-preview" key={`draft-${index}`}>
                <img src={src} alt={`attachment-${index}`} />
                <div className="image-actions">
                  <button
                    type="button"
                    aria-label="Remove image"
                    onClick={() => setImages((previous) => previous.filter((_, i) => i !== index))}
                  >
                    −
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="attach-hint">Drop or paste images here</div>
        )}
      </div>

      <div className="actions">
        <button type="submit" disabled={saving || !title.trim()}>
          {saving ? 'Saving…' : 'Save entry'}
        </button>
      </div>
    </form>
  );
}
