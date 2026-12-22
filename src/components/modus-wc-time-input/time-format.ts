const TIME_24_HOUR = /^(2[0-3]|[01]?\d)(:[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?)$/;
const TIME_12_HOUR =
  /^(1[0-2]|0?[1-9])(:[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?)\s*([ap])m$/i;

/** Convert the visible time to the format used by the value, events, and forms. */
export function parseTime(value: string, ampm: boolean): string {
  const match = (ampm ? TIME_12_HOUR : TIME_24_HOUR).exec(value.trim());
  if (!match) {
    return '';
  }

  const [, hour, rest, period] = match;
  const hours = ampm
    ? (Number(hour) % 12) + (period.toLowerCase() === 'p' ? 12 : 0)
    : Number(hour);
  return `${String(hours).padStart(2, '0')}${rest}`;
}

export function formatTime(
  value: string,
  ampm: boolean,
  showSeconds: boolean
): string {
  const time = parseTime(value, false);
  if (!time) {
    return '';
  }

  const withSeconds = showSeconds && time.length === 5 ? `${time}:00` : time;
  if (!ampm) {
    return withSeconds;
  }

  const hour = Number(time.slice(0, 2));
  const displayHour = String(hour % 12 || 12).padStart(2, '0');
  return `${displayHour}${withSeconds.slice(2)} ${hour < 12 ? 'AM' : 'PM'}`;
}

export function autoFormatTime(
  value: string,
  ampm: boolean,
  showSeconds: boolean
): string {
  const pattern = `xx:xx${showSeconds ? ':xx' : ''}${ampm ? ' xM' : ''}`;
  const next = pattern[value.length];
  return next && next !== 'x'
    ? `${value}${next}`.toUpperCase()
    : value.toUpperCase();
}
