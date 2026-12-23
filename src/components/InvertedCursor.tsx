import { useEffect, useRef } from 'react';

const SPRING_STIFFNESS = 240;
const SPRING_DAMPING = 28;

export function InvertedCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isCursorVisible = false;
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let currentX = 0;
    let currentY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let lastFrameTime = 0;

    const setCursorVisible = (visible: boolean) => {
      isCursorVisible = visible;
      cursor.classList.toggle('inverted-cursor--visible', visible);
      document.documentElement.classList.toggle('has-inverted-cursor', visible);
    };

    const hideCursor = () => {
      setCursorVisible(false);
      cancelAnimationFrame(frame);
      frame = 0;
      velocityX = 0;
      velocityY = 0;
      lastFrameTime = 0;
    };

    const isEnabled = () => finePointer.matches && !reducedMotion.matches;

    const animateCursor = (timestamp: number) => {
      const deltaTime =
        lastFrameTime === 0 ? 1 / 60 : Math.min((timestamp - lastFrameTime) / 1000, 1 / 30);
      lastFrameTime = timestamp;
      velocityX +=
        ((pointerX - currentX) * SPRING_STIFFNESS - velocityX * SPRING_DAMPING) * deltaTime;
      velocityY +=
        ((pointerY - currentY) * SPRING_STIFFNESS - velocityY * SPRING_DAMPING) * deltaTime;
      currentX += velocityX * deltaTime;
      currentY += velocityY * deltaTime;
      cursor.style.setProperty('--cursor-x', `${currentX}px`);
      cursor.style.setProperty('--cursor-y', `${currentY}px`);
      frame = 0;

      const stillMoving =
        Math.abs(pointerX - currentX) > 0.1 ||
        Math.abs(pointerY - currentY) > 0.1 ||
        Math.abs(velocityX) > 0.1 ||
        Math.abs(velocityY) > 0.1;

      if (stillMoving) {
        frame = requestAnimationFrame(animateCursor);
      } else {
        currentX = pointerX;
        currentY = pointerY;
        velocityX = 0;
        velocityY = 0;
        lastFrameTime = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isEnabled() || event.pointerType !== 'mouse') {
        hideCursor();
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!isCursorVisible) {
        currentX = pointerX;
        currentY = pointerY;
        cursor.style.setProperty('--cursor-x', `${currentX}px`);
        cursor.style.setProperty('--cursor-y', `${currentY}px`);
        setCursorVisible(true);
      }

      if (!frame) frame = requestAnimationFrame(animateCursor);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) hideCursor();
    };

    const handlePreferencesChange = () => {
      if (!isEnabled()) hideCursor();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') hideCursor();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', hideCursor);
    window.addEventListener('blur', hideCursor);
    finePointer.addEventListener('change', handlePreferencesChange);
    reducedMotion.addEventListener('change', handlePreferencesChange);

    return () => {
      hideCursor();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', hideCursor);
      window.removeEventListener('blur', hideCursor);
      finePointer.removeEventListener('change', handlePreferencesChange);
      reducedMotion.removeEventListener('change', handlePreferencesChange);
    };
  }, []);

  return <div className="inverted-cursor" aria-hidden="true" ref={cursorRef} />;
}
