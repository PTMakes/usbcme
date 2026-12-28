import MiniBar from './MiniBar';

interface ChartDataRowProps {
  name: string;
  subtitle?: string;
  year: string;
  valueText: React.ReactNode;
  barRatio: number;
  extraText?: React.ReactNode;
  col4?: React.ReactNode;
  col5?: React.ReactNode;
  /** Width of the name column in px. Default 220. */
  nameColWidth?: number;
}

export default function ChartDataRow({
  name,
  subtitle,
  year,
  valueText,
  barRatio,
  extraText,
  col4,
  col5,
  nameColWidth = 220,
}: ChartDataRowProps) {
  return (
    <div className="flex items-start gap-4 py-2.5">
      {/* Year */}
      <div className="w-[60px] shrink-0 text-data text-subtitle">{year}</div>

      {/* Name + subtitle */}
      <div className="shrink-0" style={{ width: nameColWidth }}>
        <div className="text-sm font-semibold text-main whitespace-pre-line">{name}</div>
        {subtitle && <div className="text-xs text-muted mt-0.5">{subtitle}</div>}
      </div>

      {/* Value + bar */}
      <div className="flex-1 min-w-0">
        <div className="text-data text-soft">{valueText}</div>
        <div className="mt-1.5">
          <MiniBar ratio={barRatio} />
        </div>
      </div>

      {/* Extra text */}
      {extraText !== undefined && (
        <div className="flex-1 min-w-0 text-data text-subtitle whitespace-pre-line">{extraText}</div>
      )}

      {col4 && <div className="flex-1 min-w-0">{col4}</div>}
      {col5 && <div className="flex-1 min-w-0">{col5}</div>}
    </div>
  );
}
