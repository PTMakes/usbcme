interface MiniBarProps {
  ratio: number; // 0–1, clamped internally
}

export default function MiniBar({ ratio }: MiniBarProps) {
  const clamped = Math.min(1, Math.max(0, ratio));
  return (
    <div className="relative h-1 w-full rounded-sm overflow-hidden">
      {/* track */}
      <div className="absolute inset-0 bg-track rounded-sm" />
      {/* fill */}
      <div
        className="absolute inset-y-0 left-0 rounded-sm bg-gradient-to-r from-bar-from to-bar-to"
        style={{ width: `${clamped * 100}%` }}
      />
    </div>
  );
}
