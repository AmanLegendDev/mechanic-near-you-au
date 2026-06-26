export const MELBOURNE_TIMEZONE =
  "Australia/Melbourne";

export function getMelbourneToday() {
  return new Intl.DateTimeFormat(
    "en-CA",
    {
      timeZone: MELBOURNE_TIMEZONE,
    }
  ).format(new Date());
}


export function getMelbourneTomorrow() {
  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: MELBOURNE_TIMEZONE,
  }).format(tomorrow);
}

export function formatMelbourneDate(
  date
) {
  return new Intl.DateTimeFormat(
    "en-AU",
    {
      timeZone: MELBOURNE_TIMEZONE,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  ).format(new Date(date));
}

export function formatMelbourneDateTime(
  date
) {
  return new Intl.DateTimeFormat(
    "en-AU",
    {
      timeZone: MELBOURNE_TIMEZONE,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  ).format(new Date(date));
}