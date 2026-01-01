import { useCallback, useMemo } from "react";

export function useSound(url: string) {
  const audio = useMemo(() => {
    try {
      return new Audio(url);
    } catch {
      return null;
    }
  }, [url]);

  return useCallback(() => {
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => {
      // Ignore autoplay / missing file errors
    });
  }, [audio]);
}
