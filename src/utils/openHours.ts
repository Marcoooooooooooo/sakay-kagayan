import type { OperatingHours } from '../types';

export interface OpenStatusResult {
  isOpen: boolean;
  statusLabel: 'Open now' | 'Closed' | 'Open 24 hours';
  detailText: string;
  badgeTone: 'open' | 'closed' | 'always';
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hour12}:00 ${period}` : `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

function getManilaClock(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const hour = Number(hourStr) === 24 ? 0 : Number(hourStr);
  const minute = Number(minuteStr);

  return {
    day: WEEKDAY_MAP[weekdayStr] ?? 1,
    minutes: hour * 60 + minute,
  };
}

function getScheduleForDay(
  hours: OperatingHours,
  day: number
): { open: string; close: string } | null {
  if (hours.overrides && day in hours.overrides) {
    return hours.overrides[day] ?? null;
  }
  if (hours.closedDays?.includes(day)) {
    return null;
  }
  if (hours.open && hours.close) {
    return { open: hours.open, close: hours.close };
  }
  return null;
}

export function evaluateOpenStatus(
  hours: OperatingHours,
  now: Date = new Date()
): OpenStatusResult {
  if (hours.is24Hours) {
    return {
      isOpen: true,
      statusLabel: 'Open 24 hours',
      detailText: hours.displayHours || 'Open 24/7 (PHT)',
      badgeTone: 'always',
    };
  }

  const { day, minutes } = getManilaClock(now);
  const todaySchedule = getScheduleForDay(hours, day);

  if (todaySchedule) {
    const openMin = parseMinutes(todaySchedule.open);
    const closeMin = parseMinutes(todaySchedule.close);

    // Handle overnight schedules (e.g., 16:00 to 02:00)
    const isOvernight = closeMin < openMin;
    const isCurrentlyOpen = isOvernight
      ? minutes >= openMin || minutes < closeMin
      : minutes >= openMin && minutes < closeMin;

    if (isCurrentlyOpen) {
      return {
        isOpen: true,
        statusLabel: 'Open now',
        detailText: `Closes ${formatTime12h(todaySchedule.close)} PHT`,
        badgeTone: 'open',
      };
    }

    if (minutes < openMin) {
      return {
        isOpen: false,
        statusLabel: 'Closed',
        detailText: `Opens ${formatTime12h(todaySchedule.open)} PHT`,
        badgeTone: 'closed',
      };
    }
  }

  // Find next open day within the next 7 days
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const nextSchedule = getScheduleForDay(hours, nextDay);
    if (nextSchedule) {
      const dayLabel = offset === 1 ? 'tomorrow' : DAY_NAMES[nextDay];
      return {
        isOpen: false,
        statusLabel: 'Closed',
        detailText: `Opens ${formatTime12h(nextSchedule.open)} ${dayLabel}`,
        badgeTone: 'closed',
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: 'Closed',
    detailText: hours.displayHours,
    badgeTone: 'closed',
  };
}
