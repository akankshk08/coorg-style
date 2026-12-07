import { weddingDetails as w } from '../config/wedding.js';

const pad = (n) => String(n).padStart(2, '0');

/** Exact moment of the ceremony, built from the configured local date, time and UTC offset. */
export const ceremonyStart = new Date(`${w.weddingDate}T${w.weddingTime}:00${w.utcOffset}`);
export const ceremonyEnd = new Date(`${w.weddingDate}T${w.endTime || w.weddingTime}:00${w.utcOffset}`);
const safeEnd =
  ceremonyEnd > ceremonyStart ? ceremonyEnd : new Date(ceremonyStart.getTime() + 5 * 3600 * 1000);

export const isDateValid = !Number.isNaN(ceremonyStart.getTime());

const fmt = (opts) => new Intl.DateTimeFormat('en-IN', { timeZone: w.timeZone, ...opts });

export const display = {
  dayName: isDateValid ? fmt({ weekday: 'long' }).format(ceremonyStart) : '[DAY]',
  longDate: isDateValid
    ? fmt({ day: 'numeric', month: 'long', year: 'numeric' }).format(ceremonyStart)
    : '[WEDDING DATE]',
  // e.g. 14 · 02 · 2027
  dotDate: isDateValid
    ? fmt({ day: '2-digit', month: '2-digit', year: 'numeric' }).format(ceremonyStart).replaceAll('/', ' · ')
    : '[WEDDING DATE]',
  time: isDateValid
    ? fmt({ hour: 'numeric', minute: '2-digit', hour12: true }).format(ceremonyStart).toUpperCase()
    : '[TIME]',
};

export const coupleNames = `${w.brideName} & ${w.groomName}`;
export const monogram = `${w.brideName.trim().charAt(0)}${w.groomName.trim().charAt(0)}`.toUpperCase();

/** Only allow https links from config, so a typo can't inject a javascript: URL. */
const httpsOnly = (url) => {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' ? u.href : '';
  } catch {
    return '';
  }
};

export const mapsUrl =
  httpsOnly(w.googleMapsLink) ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${w.venueName}, ${w.venueAddress}`,
  )}`;

const rsvpDigits = String(w.rsvpNumber).replace(/\D/g, '');
export const rsvpConfigured = Boolean(httpsOnly(w.rsvpLink)) || rsvpDigits.length >= 8;
export const rsvpUrl =
  httpsOnly(w.rsvpLink) ||
  `https://wa.me/${rsvpDigits.length >= 8 ? rsvpDigits : ''}?text=${encodeURIComponent(
    `${w.rsvpMessage}\n— RSVP for the wedding of ${coupleNames}`,
  )}`;

const utcStamp = (d) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours(),
  )}${pad(d.getUTCMinutes())}00Z`;

const eventTitle = `Wedding of ${coupleNames}`;
const eventLocation = `${w.venueName}, ${w.venueAddress}`;
const eventDetails = `We look forward to celebrating with you.\nDirections: ${mapsUrl}`;

export const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
  eventTitle,
)}&dates=${utcStamp(ceremonyStart)}/${utcStamp(safeEnd)}&details=${encodeURIComponent(
  eventDetails,
)}&location=${encodeURIComponent(eventLocation)}`;

const icsEscape = (s) =>
  s
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/([,;])/g, '\\$1');

/** RFC 5545: lines longer than 75 characters continue on the next line, starting with a space. */
const foldLine = (line) => line.match(/.{1,73}/g).join('\r\n ');

/** Downloads an .ics file that opens in Apple Calendar, Outlook and most phone calendars. */
export function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Coorg Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${utcStamp(ceremonyStart)}-${monogram}@wedding-invitation`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(ceremonyStart)}`,
    `DTEND:${utcStamp(safeEnd)}`,
    `SUMMARY:${icsEscape(eventTitle)}`,
    `LOCATION:${icsEscape(eventLocation)}`,
    `DESCRIPTION:${icsEscape(eventDetails)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsEscape(eventTitle)} is tomorrow`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .map(foldLine)
    .join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-invitation.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Friendly reminders while editing: shown in the browser console during `npm run dev` only. */
export function warnAboutPlaceholders() {
  if (!import.meta.env.DEV) return;
  const todo = [];
  if (/NAME/.test(w.brideName + w.groomName)) todo.push('brideName / groomName');
  if (/VENUE NAME|Venue Name|Full Address/.test(w.venueName + w.venueAddress))
    todo.push('venueName / venueAddress');
  if (!rsvpConfigured) todo.push('rsvpNumber (or rsvpLink)');
  if (!isDateValid) todo.push('weddingDate / weddingTime (invalid format)');
  if (todo.length) console.info(`[invitation] Update in src/config/wedding.js: ${todo.join(', ')}`);
}
