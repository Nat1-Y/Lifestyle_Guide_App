import { dayKey } from './dates.js';

// A daily calendar event with an alert. It has no time zone, so it follows local time.
export const makeReminder = (time, minutes, now = new Date()) => {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, '');
  const start = `${dayKey(now).replaceAll('-', '')}T${time.replace(':', '')}00`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//MindRead//EN',
    'BEGIN:VEVENT',
    'UID:daily-reading@mindread',
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DURATION:PT${minutes}M`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:Time to read',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Time to read',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
};
