import { isSameYear, isValid } from "date-fns";

import { formatDatetime } from "../formatDatetime/formatDatetime";

import { getFormatTokens } from "./utils";

export type Format =
  // 23. september - 24. september 2020
  // 23. september 2019 - 9. januar 2020
  | "default"
  // august - september 2020
  // august 2023 - juni 2024
  | "month"
  // 23.09.2019 - 24.09.2019
  | "short";

type DateInput = string | Date;

type Params = {
  startDate: DateInput;
  endDate?: DateInput;
  present?: boolean;
  format?: Format;
};

function toDate(value?: DateInput): Date | null {
  if (!value) return null;

  return typeof value === "string" ? new Date(value) : value;
}

export function formatDateInterval({
  startDate,
  endDate,
  format = "default",
  present,
}: Params): string {
  const start = toDate(startDate);

  if (!start || !isValid(start)) return "";

  if (present) {
    const { start: startFormat } = getFormatTokens(format, false);

    return `${formatDatetime(start, startFormat)} –– Present`;
  }

  if (!endDate) {
    const { start: startFormat } = getFormatTokens(format, false);

    return formatDatetime(start, startFormat);
  }

  const end = toDate(endDate);

  if (!end || !isValid(end)) return "";

  const { start: startFormat, end: endFormat } = getFormatTokens(
    format,
    isSameYear(start, end),
  );

  return `${formatDatetime(start, startFormat)} –– ${formatDatetime(end, endFormat)}`;
}
