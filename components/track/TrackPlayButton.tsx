"use client";

import { usePlayerStore } from "@/hooks/usePlayerStore";
import { Track } from "@/types/track";
import { Button } from "@/components/ui/button";

export default function TrackPlayButton({ track }: { track: Track }) {
  const isCurrentTrack = usePlayerStore((s) => s.currentTrack?.id === track.id);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const play = usePlayerStore((s) => s.play);
  const pause = usePlayerStore((s) => s.pause);
  const resume = usePlayerStore((s) => s.resume);

  function handleClick() {
    if (isCurrentTrack) {
      isPlaying ? pause() : resume();
    } else {
      play(track);
    }
  }

  return (
    <Button size="lg" onClick={handleClick}>
      {isCurrentTrack
        ? isPlaying
          ? "⏸ Pause"
          : "▶ Resume"
        : "▶ Play this track"}
    </Button>
  );
}
