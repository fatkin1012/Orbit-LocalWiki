import React, { useEffect, type ReactNode } from 'react';
import ViewportOverlay from './ViewportOverlay';

export type DialogAction = {
  label: string;
  variant?: 'primary' | 'ghost' | 'danger';
  disabled?: boolean;
  onClick: () => void | Promise<void>;
};

type Props = {
  title: string;
  children?: ReactNode;
  actions: DialogAction[];
  onClose: () => void;
};

export default function ConfirmDialog({ title, children, actions, onClose }: Props) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <ViewportOverlay
      className="confirm-overlay"
      labelledBy="sapwiki-dialog-title"
      onBackdrop={onClose}
    >
      <div className="confirm-dialog">
        <h3 id="sapwiki-dialog-title">{title}</h3>
        {children ? <div className="confirm-body">{children}</div> : null}
        <div className="confirm-actions">
          {actions.map((action) => (
            <button
              key={action.label}
              type="button"
              className={
                action.variant === 'danger'
                  ? 'danger'
                  : action.variant === 'primary'
                  ? 'primary'
                  : 'ghost'
              }
              disabled={action.disabled}
              onClick={() => void action.onClick()}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </ViewportOverlay>
  );
}
