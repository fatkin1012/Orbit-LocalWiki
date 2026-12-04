import React, { useEffect, useRef, type ReactNode } from 'react';

type Props = {
  className: string;
  children: ReactNode;
  labelledBy?: string;
  onBackdrop?: () => void;
};

/**
 * The host mounts plugins inside a transformed scroll container, which makes
 * `position: fixed` resolve against the content box instead of the viewport.
 * Detect the real scroll container (across shadow boundaries) and pin the
 * overlay to the part of it that is currently visible.
 */
function findScrollContainer(start: HTMLElement | null): HTMLElement | null {
  let node: Node | null = start ? start.parentElement : null;

  while (node) {
    if (node instanceof HTMLElement) {
      const style = window.getComputedStyle(node);
      const scrollsY =
        /(auto|scroll|overlay)/.test(style.overflowY) &&
        node.scrollHeight > node.clientHeight + 1;
      const scrollsX =
        /(auto|scroll|overlay)/.test(style.overflowX) &&
        node.scrollWidth > node.clientWidth + 1;

      if (scrollsY || scrollsX) {
        return node;
      }
    }

    const root = node.getRootNode();
    node = root instanceof ShadowRoot ? root.host : node.parentNode;
  }

  return null;
}

export default function ViewportOverlay({ className, children, labelledBy, onBackdrop }: Props) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const scroller = findScrollContainer(overlay);
    if (!scroller || scroller === document.documentElement || scroller === document.body) {
      return;
    }

    const apply = () => {
      overlay.style.position = 'absolute';
      overlay.style.top = `${scroller.scrollTop}px`;
      overlay.style.left = `${scroller.scrollLeft}px`;
      overlay.style.width = `${scroller.clientWidth}px`;
      overlay.style.height = `${scroller.clientHeight}px`;
      overlay.style.right = 'auto';
      overlay.style.bottom = 'auto';
      overlay.style.setProperty('--pv-vh', `${scroller.clientHeight * 0.01}px`);
    };

    apply();
    scroller.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);

    return () => {
      scroller.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
      overlay.style.removeProperty('--pv-vh');
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className={className}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onBackdrop?.();
      }}
    >
      {children}
    </div>
  );
}
