import { useCallback, useEffect, useMemo } from "react";

export function useLoopingSound(url: string) {
  const audio = useMemo(() => {
    try {
      const a = new Audio(url);
      a.loop = true;
      a.preload = "auto";
      return a;
    } catch {
      return null;
    }
  }, [url]);

  useEffect(() => {
    return () => {
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
    };
  }, [audio]);

  const play = useCallback(() => {
    if (!audio) return;
    audio.loop = true;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Ignore autoplay / missing file errors
    });
  }, [audio]);

  const stop = useCallback(() => {
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
  }, [audio]);

  return { play, stop };
}
