import { Format } from "./formatDateInterval";

export function getFormatTokens(format: Format, sameYear: boolean) {
  if (format === "short") {
    return {
      start: "dateWithYearShort" as const,
      end: "dateWithYearShort" as const,
    };
  }

  if (format === "month") {
    return {
      start: sameYear ? ("month" as const) : ("monthWithYear" as const),
      end: "monthWithYear" as const,
    };
  }

  return {
    start: sameYear ? ("date" as const) : ("dateWithYear" as const),
    end: "dateWithYear" as const,
  };
}
