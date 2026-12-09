import { cn } from "@/lib/utils";

interface MeteorTrack {
  leftPercent: number;
  delaySeconds: number;
  durationSeconds: number;
  topOffsetPx: number;
}

function buildDeterministicTracks(count: number): MeteorTrack[] {
  const tracks: MeteorTrack[] = [];
  for (let i = 0; i < count; i += 1) {
    const phi = ((i * 0.61803398875) % 1);
    const leftPercent = Math.round(5 + phi * 90);
    const delaySeconds = Number((0.25 + ((i * 0.37) % 1.9)).toFixed(2));
    const durationSeconds = 4 + (i % 5);
    const topOffsetPx = -12 + ((i * 19) % 48);
    tracks.push({
      leftPercent,
      delaySeconds,
      durationSeconds,
      topOffsetPx,
    });
  }
  return tracks;
}

export function Meteors({
  number = 12,
  className,
}: {
  number?: number;
  className?: string;
}) {
  const tracks = buildDeterministicTracks(number);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {tracks.map((track, idx) => (
        <span
          key={`meteor-${idx}`}
          className={cn(
            "animate-meteor-effect absolute h-px w-px rounded-full bg-[var(--accent)]/60 shadow-[0_0_0_1px_rgba(153,102,255,0.12)] rotate-[215deg]",
            "before:content-[''] before:absolute before:top-1/2 before:-translate-y-1/2 before:h-px before:w-14 before:bg-gradient-to-r before:from-[var(--brand-violet)]/55 before:via-[var(--border)]/40 before:to-transparent",
            className
          )}
          style={{
            top: `${track.topOffsetPx}px`,
            left: `${track.leftPercent}%`,
            animationDelay: `${track.delaySeconds}s`,
            animationDuration: `${track.durationSeconds}s`,
          }}
        />
      ))}
    </div>
  );
}
