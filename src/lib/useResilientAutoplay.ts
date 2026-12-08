import { useEffect, useRef } from "react";

/**
 * Keeps a muted background video looping: browsers sometimes refuse or pause
 * autoplay, so retry every second and on the first tap/click. Skipped for
 * reduced-motion users, who get the still first frame instead.
 */
export function useResilientAutoplay() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tryPlay = () => {
      if (!video.paused) return;
      video.muted = true;
      video.play()?.catch(() => {});
    };

    tryPlay();
    const timer = window.setInterval(tryPlay, 1000);
    const onFirstInteraction = () => {
      tryPlay();
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("touchstart", onFirstInteraction);
    };
    document.addEventListener("click", onFirstInteraction);
    document.addEventListener("touchstart", onFirstInteraction, { passive: true });

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("click", onFirstInteraction);
      document.removeEventListener("touchstart", onFirstInteraction);
    };
  }, []);

  return ref;
}
