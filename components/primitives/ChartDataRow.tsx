import { YEAR_COL_WIDTH } from './HeaderRow';
import MiniBar from './MiniBar';

interface ChartDataRowProps {
  name: string;
  subtitle?: string;
  /** Optional click handler on the name text (e.g. to open a detail modal). */
  onNameClick?: () => void;
  /** Optional thumbnail / button rendered beside the name (e.g. wire protocol chart). */
  nameLeading?: React.ReactNode;
  year: string;
  family?: string;
  familyColWidth?: number;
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
  onNameClick,
  nameLeading,
  year,
  family,
  familyColWidth = 115,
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
      <div
        className="shrink-0 whitespace-nowrap text-data text-subtitle"
        style={{ width: YEAR_COL_WIDTH }}
      >
        {year}
      </div>

      {/* Name + subtitle */}
      <div
        className={nameLeading ? 'shrink-0 flex items-center gap-2.5' : 'shrink-0'}
        style={{ width: nameColWidth }}
      >
        {nameLeading}
        <div className="min-w-0">
          {onNameClick ? (
            <button
              type="button"
              onClick={onNameClick}
              className="text-left text-sm font-semibold text-main hover:text-accent whitespace-pre-line cursor-pointer transition-colors"
            >
              {name}
            </button>
          ) : (
            <div className="text-sm font-semibold text-main whitespace-pre-line">{name}</div>
          )}
          {subtitle && <div className="text-xs text-muted mt-0.5">{subtitle}</div>}
        </div>
      </div>

      {/* Optional family */}
      {family !== undefined && (
        <div
          className="shrink-0 text-data text-subtitle"
          style={{ width: familyColWidth }}
        >
          {family}
        </div>
      )}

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
