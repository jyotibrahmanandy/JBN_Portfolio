/**
 * Custom pointer cursor for fine-pointer mouse devices.
 * Disabled completely on touch screens and when prefers-reduced-motion is enabled.
 */
export function initCustomCursor() {
  const isFineMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isFineMouse || reducedMotion) {
    return () => { };
  }

  const dot = document.createElement('div');
  dot.className = 'custom-cursor-dot';
  dot.setAttribute('aria-hidden', 'true');

  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';
  ring.setAttribute('aria-hidden', 'true');

  const ringLabel = document.createElement('span');
  ringLabel.className = 'custom-cursor-ring-label';
  ringLabel.textContent = 'Open';
  ring.appendChild(ringLabel);

  document.body.append(dot, ring);
  document.body.classList.add('has-custom-cursor');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let pressScale = 1;
  let visible = false;
  let rafId = null;

  function renderFrame() {
    ringX += (targetX - ringX) * 0.2;
    ringY += (targetY - ringY) * 0.2;

    dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${pressScale})`;

    if (!document.hidden && visible) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (rafId === null && visible && !document.hidden) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  function updateHoverState(target) {
    if (!(target instanceof Element)) return;

    const isFormField = Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
    if (isFormField) {
      dot.classList.add('is-hidden');
      ring.classList.add('is-hidden');
      ring.classList.remove('is-interactive', 'is-folder');
      return;
    }

    dot.classList.remove('is-hidden');
    ring.classList.remove('is-hidden');

    const isFolderTab = Boolean(target.closest('.folder-tab'));
    const isButtonOrLink = Boolean(target.closest('a, button, [role="button"]')) && !isFolderTab;
    const isFolder = Boolean(target.closest('.project-folder'));

    if ((isFolder || isFolderTab) && !isButtonOrLink) {
      ring.classList.add('is-folder');
      ring.classList.remove('is-interactive');
    } else if (isButtonOrLink) {
      ring.classList.add('is-interactive');
      ring.classList.remove('is-folder');
    } else {
      ring.classList.remove('is-interactive', 'is-folder');
    }
  }

  function onPointerMove(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    targetX = event.clientX;
    targetY = event.clientY;

    if (!visible) {
      visible = true;
      ringX = targetX;
      ringY = targetY;
      dot.classList.add('is-visible');
      ring.classList.add('is-visible');
    }

    updateHoverState(event.target);
    startLoop();
  }

  function onPointerDown(event) {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    pressScale = 0.8;
    startLoop();
  }

  function onPointerUp() {
    pressScale = 1;
    startLoop();
  }

  function onPointerLeave() {
    visible = false;
    dot.classList.remove('is-visible');
    ring.classList.remove('is-visible');
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function onVisibilityChange() {
    if (document.hidden && rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      startLoop();
    }
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  document.addEventListener('mouseleave', onPointerLeave);
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', onPointerUp);
    document.removeEventListener('mouseleave', onPointerLeave);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    document.body.classList.remove('has-custom-cursor');
    dot.remove();
    ring.remove();
  };
}
