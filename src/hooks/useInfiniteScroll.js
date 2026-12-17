import { useEffect } from 'react';

const PIXELS_PER_SECOND = 18;

export default function useInfiniteScroll(railRef, { enabled = true, cycleKey = '' } = {}) {
  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !enabled) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let gesturePaused = false;
    let frameId = null;
    let previousFrameTime = 0;
    let scrollPosition = 0;
    let gestureTimer;

    function stop() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      previousFrameTime = 0;
    }

    function animate(timestamp) {
      if (!previousFrameTime) previousFrameTime = timestamp;
      const elapsed = Math.min(timestamp - previousFrameTime, 50);
      previousFrameTime = timestamp;

      const track = rail.querySelector('.auto-rail-track');
      const firstGroup = track?.querySelector('.auto-rail-group');
      const gap = track ? Number.parseFloat(window.getComputedStyle(track).columnGap) || 0 : 0;
      const loopDistance = firstGroup ? firstGroup.getBoundingClientRect().width + gap : 0;

      if (loopDistance > 0 && rail.scrollWidth > rail.clientWidth) {
        scrollPosition = (scrollPosition + elapsed * PIXELS_PER_SECOND / 1000) % loopDistance;
        rail.scrollLeft = Math.round(scrollPosition);
      }

      frameId = window.requestAnimationFrame(animate);
    }

    function syncAnimation() {
      const paused = rail.matches(':hover')
        || rail.contains(document.activeElement)
        || gesturePaused
        || document.hidden
        || motionPreference.matches;
      if (paused) {
        stop();
      } else if (frameId === null) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    function onPointerEnter(event) {
      if (event.pointerType !== 'touch') {
        syncAnimation();
      }
    }

    function onPointerLeave() {
      syncAnimation();
    }

    function onFocusIn() {
      syncAnimation();
    }

    function onFocusOut(event) {
      if (!event.relatedTarget || !rail.contains(event.relatedTarget)) {
        window.requestAnimationFrame(syncAnimation);
      }
    }

    function pauseForGesture() {
      gesturePaused = true;
      scrollPosition = rail.scrollLeft;
      syncAnimation();
      window.clearTimeout(gestureTimer);
      gestureTimer = window.setTimeout(() => {
        gesturePaused = false;
        syncAnimation();
      }, 1200);
    }

    function onVisibilityChange() {
      syncAnimation();
    }

    rail.scrollLeft = 0;
    scrollPosition = 0;
    rail.addEventListener('pointerenter', onPointerEnter);
    rail.addEventListener('pointerleave', onPointerLeave);
    rail.addEventListener('focusin', onFocusIn);
    rail.addEventListener('focusout', onFocusOut);
    rail.addEventListener('touchstart', pauseForGesture, { passive: true });
    rail.addEventListener('wheel', pauseForGesture, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    motionPreference.addEventListener('change', syncAnimation);
    syncAnimation();

    return () => {
      stop();
      window.clearTimeout(gestureTimer);
      rail.removeEventListener('pointerenter', onPointerEnter);
      rail.removeEventListener('pointerleave', onPointerLeave);
      rail.removeEventListener('focusin', onFocusIn);
      rail.removeEventListener('focusout', onFocusOut);
      rail.removeEventListener('touchstart', pauseForGesture);
      rail.removeEventListener('wheel', pauseForGesture);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionPreference.removeEventListener('change', syncAnimation);
    };
  }, [railRef, enabled, cycleKey]);
}
