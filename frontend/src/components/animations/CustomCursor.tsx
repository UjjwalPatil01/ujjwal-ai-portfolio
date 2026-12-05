import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'link' | 'button' | 'card' | 'nav' | 'icon';

const INSTANCE_ATTR = 'data-custom-cursor-active';

function isFineHoverDevice(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return hasFinePointer && canHover && !prefersReducedMotion;
}

function isNativeCursorSurface(target: HTMLElement): boolean {
  if (target.closest('iframe, embed, object, select')) {
    return true;
  }
  if (target.closest('textarea, [contenteditable="true"], [contenteditable=""]')) {
    return true;
  }
  const input = target.closest('input');
  if (input) {
    const type = (input.getAttribute('type') || 'text').toLowerCase();
    if (!['button', 'submit', 'reset', 'checkbox', 'radio', 'range', 'color', 'file'].includes(type)) {
      return true;
    }
  }
  return false;
}

function resolveCursorVariant(target: HTMLElement): CursorVariant {
  const navLink = target.closest('header nav a, footer nav a, nav a');
  if (navLink) {
    return 'nav';
  }

  const buttonEl = target.closest('button, [role="button"], input[type="submit"], input[type="button"]');
  if (buttonEl) {
    const hasVisibleText = (buttonEl.textContent || '').trim().length > 0;
    return hasVisibleText ? 'button' : 'icon';
  }

  const linkEl = target.closest('a[href]');
  if (linkEl) {
    const hasVisibleText = (linkEl.textContent || '').trim().length > 0;
    return hasVisibleText ? 'link' : 'icon';
  }

  const cardEl = target.closest('#projects article, [aria-label="Additional Engineering Projects"] article');
  if (cardEl) {
    return 'card';
  }

  return 'default';
}

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(() => isFineHoverDevice());
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringPosRef = useRef<HTMLDivElement | null>(null);
  const ringVisualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return;
    }

    const fineQuery = window.matchMedia('(pointer: fine)');
    const hoverQuery = window.matchMedia('(hover: hover)');
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncCapability = () => {
      setEnabled(fineQuery.matches && hoverQuery.matches && !reducedQuery.matches);
    };

    syncCapability();
    fineQuery.addEventListener('change', syncCapability);
    hoverQuery.addEventListener('change', syncCapability);
    reducedQuery.addEventListener('change', syncCapability);

    return () => {
      fineQuery.removeEventListener('change', syncCapability);
      hoverQuery.removeEventListener('change', syncCapability);
      reducedQuery.removeEventListener('change', syncCapability);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (!enabled) {
      root.classList.remove('has-custom-cursor');
      return;
    }

    // Prevent duplicate active cursor instances if mounted more than once
    if (root.hasAttribute(INSTANCE_ATTR)) {
      return;
    }

    const dotEl = dotRef.current;
    const ringPosEl = ringPosRef.current;
    const ringVisualEl = ringVisualRef.current;
    if (!dotEl || !ringPosEl || !ringVisualEl) {
      return;
    }

    root.setAttribute(INSTANCE_ATTR, 'true');
    root.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let isVisible = false;
    let isPressed = false;
    let isNativeSurface = false;
    let currentVariant: CursorVariant = 'default';
    let rafId: number | null = null;

    const LERP_FACTOR = 0.18;
    const SNAP_EPSILON = 0.05;

    const applyVisualState = () => {
      const visible = isVisible && !isNativeSurface;
      dotEl.style.opacity = visible ? '1' : '0';
      ringVisualEl.style.opacity = visible ? '1' : '0';
      dotEl.dataset.state = currentVariant;
      dotEl.dataset.pressed = isPressed ? 'true' : 'false';
      ringVisualEl.dataset.state = currentVariant;
      ringVisualEl.dataset.pressed = isPressed ? 'true' : 'false';
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      const dx = targetX - ringX;
      const dy = targetY - ringY;

      if (Math.abs(dx) < SNAP_EPSILON && Math.abs(dy) < SNAP_EPSILON) {
        ringX = targetX;
        ringY = targetY;
        ringPosEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        rafId = null;
        return;
      }

      ringX += dx * LERP_FACTOR;
      ringY += dy * LERP_FACTOR;
      ringPosEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateTargetFromEvent = (clientX: number, clientY: number, target: EventTarget | null) => {
      const firstReveal = !isVisible;
      targetX = clientX;
      targetY = clientY;

      if (firstReveal) {
        ringX = targetX;
        ringY = targetY;
        ringPosEl.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      // Inner dot tracks pointer immediately with zero interpolation lag
      dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (target instanceof HTMLElement) {
        isNativeSurface = isNativeCursorSurface(target);
        currentVariant = isNativeSurface ? 'default' : resolveCursorVariant(target);
      } else {
        isNativeSurface = false;
        currentVariant = 'default';
      }

      isVisible = true;
      applyVisualState();
      startLoop();
    };

    const onMouseMove = (event: MouseEvent) => {
      updateTargetFromEvent(event.clientX, event.clientY, event.target);
    };

    const onMouseOver = (event: MouseEvent) => {
      if (event.target instanceof HTMLElement) {
        isNativeSurface = isNativeCursorSurface(event.target);
        currentVariant = isNativeSurface ? 'default' : resolveCursorVariant(event.target);
        applyVisualState();
      }
    };

    const onMouseDown = (event: MouseEvent) => {
      if (event.button !== 0) return;
      isPressed = true;
      applyVisualState();
    };

    const onMouseUp = () => {
      isPressed = false;
      applyVisualState();
    };

    const onMouseLeave = () => {
      isVisible = false;
      isPressed = false;
      applyVisualState();
      stopLoop();
    };

    const onWindowBlur = () => {
      isVisible = false;
      isPressed = false;
      applyVisualState();
      stopLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible) {
        startLoop();
      }
    };

    applyVisualState();

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseup', onMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stopLoop();
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      root.classList.remove('has-custom-cursor');
      root.removeAttribute(INSTANCE_ATTR);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div ref={ringPosRef} className="custom-cursor-ring-pos">
        <div ref={ringVisualRef} className="custom-cursor-ring" data-state="default" data-pressed="false" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" data-state="default" data-pressed="false">
        <span className="custom-cursor-dot-core" />
      </div>
    </div>
  );
};
