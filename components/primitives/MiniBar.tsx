interface MiniBarProps {
  ratio: number; // 0–1, clamped internally
}

export default function MiniBar({ ratio }: MiniBarProps) {
  const clamped = Math.min(1, Math.max(0, ratio));
  return (
    <div className="relative h-1 w-full rounded-sm overflow-hidden">
      {/* track */}
      <div className="absolute inset-0 bg-white/8 rounded-sm" />
      {/* fill */}
      <div
        className="absolute inset-y-0 left-0 rounded-sm bg-gradient-to-r from-[#425C6F] to-[#89A1A8]"
        style={{ width: `${clamped * 100}%` }}
      />
    </div>
  );
}
