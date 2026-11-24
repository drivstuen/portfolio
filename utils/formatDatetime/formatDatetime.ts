import { format, isValid } from "date-fns";
import { enUS } from "date-fns/locale";

const datetimeFormats = {
  // 23:45
  time: "h:mm a",
  // kl. 23:45
  timeWithPrefix: "'at' h:mm a",
  // mandag
  dayOfWeek: "eeee",
  // september
  month: "MMMM",
  // 2020
  year: "yyyy",
  // september 2020
  monthWithYear: "MMMM yyyy",

  // 23. september kl. 23:45
  datetime: "d MMMM 'at' h:mm a",
  // mandag 23. september kl. 23:45
  datetimeWithDay: "eeee, d MMMM 'at' h:mm a",
  // 23. september 2020 kl. 23:45
  datetimeWithYear: "d MMMM yyyy 'at' h:mm a",
  // 23.09.2020 kl. 23:45
  datetimeWithYearShort: "dd.MM.yyyy 'at' h:mm a",

  // 23. september
  date: "d MMMM",
  // 23.09
  dateShort: "dd.MM",
  // 23. september 2020
  dateWithYear: "d MMMM yyyy",
  // 23.09.2020
  dateWithYearShort: "dd.MM.yyyy",
  // mandag 23. september
  dateWithDay: "eeee d MMMM",

  // 2026-01-01T00:00:00.000
  isoDatetime: "yyyy-MM-dd'T'HH:mm:ss",
  // 2026-02-01
  isoDate: "yyyy-MM-dd",
} as const;

type DatetimeFormat = keyof typeof datetimeFormats;

export function formatDatetime(
  date: Date | string | null,
  datetimeFormat: DatetimeFormat,
): string {
  if (!date) return "";

  const datetime = new Date(date);

  if (!isValid(datetime)) return "";

  const dateFnsFormat = datetimeFormats[datetimeFormat];

  return format(datetime, dateFnsFormat, {
    locale: enUS,
  });
}
