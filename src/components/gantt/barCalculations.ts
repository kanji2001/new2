/**
 * Bar position calculation utilities
 * Mirrors the logic from temp/src/components/GanttGrid/components/GanttBars.tsx
 */

export interface BarPosition {
  startOffset: number;
  barWidth: number;
}

export function parseISODate(dateString: string): Date | null {
  if (!dateString) return null;

  // Remove timezone info (Z or +/-offset) to treat as LOCAL time
  let localDateString = dateString;
  if (/[zZ]$/.test(dateString)) {
    localDateString = dateString.slice(0, -1);
  } else if (/[+\-]\d{2}:?\d{2}$/.test(dateString)) {
    localDateString = dateString.replace(/[+\-]\d{2}:?\d{2}$/, '');
  }

  // ISO-like form: YYYY-MM-DDTHH:MM:SS
  const m = localDateString.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/);
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]) - 1;
    const day = Number(m[3]);
    const hh = Number(m[4]);
    const mm = Number(m[5]);
    const ss = Number(m[6]);
    return new Date(year, month, day, hh, mm, ss);
  }

  // Date-only YYYY-MM-DD
  const dmatch = localDateString.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dmatch) {
    const year = Number(dmatch[1]);
    const month = Number(dmatch[2]) - 1;
    const day = Number(dmatch[3]);
    return new Date(year, month, day, 0, 0, 0);
  }

  return null;
}

export function getUnitDuration(timeUnit: string): number {
  switch (timeUnit) {
    case 'second': return 1000;
    case 'minute': return 60 * 1000;
    case 'hour': return 60 * 60 * 1000;
    case 'day': return 24 * 60 * 60 * 1000;
    case 'week': return 7 * 24 * 60 * 60 * 1000;
    case 'month': return 30 * 24 * 60 * 60 * 1000;
    case 'year': return 365 * 24 * 60 * 60 * 1000;
    case 'decade': return 10 * 365 * 24 * 60 * 60 * 1000;
    case 'century': return 100 * 365 * 24 * 60 * 60 * 1000;
    default: return 1000;
  }
}

/**
 * Calculate bar position and width relative to current time
 * Uses CENTER MARKER (NOW) as reference point
 * 
 * This matches the exact formula from temp/src:
 * startOffset = ((startTime - currentTime.getTime()) / unitDuration) * actualCellWidth
 * barWidth = ((endTime - startTime) / unitDuration) * actualCellWidth
 * 
 * @param startDate - ISO date string for task start
 * @param endDate - ISO date string for task end
 * @param currentTime - Current time reference (center marker)
 * @param timeUnit - Time unit ('second', 'minute', 'hour', etc.)
 * @param actualCellWidth - Actual cell width (baseCellWidth * multiplier)
 * @returns BarPosition with startOffset (px from center) and barWidth (px)
 */
export function calculateBarPosition(
  startDate: string,
  endDate: string,
  currentTime: Date,
  timeUnit: string,
  actualCellWidth: number
): BarPosition | null {
  if (!startDate || !endDate) return null;

  const s = parseISODate(startDate);
  const e = parseISODate(endDate);

  if (!s || !e) return null;

  // Convert all dates to millisecond timestamps for precise calculation
  const now = currentTime.getTime();
  const startTime = s.getTime();
  const endTime = e.getTime();

  // Get unit duration in milliseconds
  const unitDuration = getUnitDuration(timeUnit);

  // Calculate offset from center (currentTime position)
  // Formula: ((startTime - now) / unitDuration) * actualCellWidth
  // Negative = to the left of center, Positive = to the right of center
  const startOffset = ((startTime - now) / unitDuration) * actualCellWidth;

  // Calculate bar width based on duration in selected time unit
  // Formula: ((endTime - startTime) / unitDuration) * actualCellWidth
  const barDuration = ((endTime - startTime) / unitDuration) * actualCellWidth;

  // Use minimum 2px for visibility
  const barWidth = Math.max(barDuration, 2);

  return { startOffset, barWidth };
}

/**
 * Get cell width multiplier based on time unit
 * Mirrors: const cellWidth = 40; with multipliers
 */
export function getCellWidthMultiplier(timeUnit: string): number {
  switch (timeUnit) {
    case 'second': return 1.0;
    case 'minute': return 1.5;
    case 'hour': return 2.0;
    case 'day': return 2.5;
    case 'week': return 3.5;
    case 'month': return 3.0;
    case 'year': return 4.0;
    case 'decade': return 4.5;
    case 'century': return 5.0;
    default: return 1.0;
  }
}

/**
 * Darken a hex color by a percentage
 */
export function darkenColor(hex: string, strength: number = 0.15): string {
  try {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    const factor = Math.max(0, 1 - strength);
    const nr = Math.round(r * factor);
    const ng = Math.round(g * factor);
    const nb = Math.round(b * factor);
    const toHex = (v: number) => v.toString(16).padStart(2, '0');
    return `#${toHex(nr)}${toHex(ng)}${toHex(nb)}`;
  } catch (e) {
    return hex;
  }
}
