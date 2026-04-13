import type { PowerProtocol } from '@/data/types';

interface PdChipProps {
  pdSpec: PowerProtocol;
  onClick?: () => void;
}

/** Converts a 6-digit hex color to an rgba string with the given alpha (0–255). */
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${(alpha / 255).toFixed(2)})`;
}

export default function PdChip({ pdSpec, onClick }: PdChipProps) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center px-[7px] py-[3px] rounded text-chip font-semibold cursor-pointer"
      style={{
        color: pdSpec.color,
        backgroundColor: hexToRgba(pdSpec.color, 28),
        border: `1px solid ${hexToRgba(pdSpec.color, 110)}`,
      }}
    >
      {pdSpec.protocol}
    </button>
  );
}
