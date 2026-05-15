const ptBrDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
});

const ptBrWeekdayFormatter = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  timeZone: "UTC",
});

function toUtcDate(isoDate: string) {
  return new Date(`${isoDate}T00:00:00.000Z`);
}

export function formatDisplayDate(isoDate: string) {
  const [day, month] = ptBrDateFormatter
    .format(toUtcDate(isoDate))
    .replace(".", "")
    .split(" de ");

  const shortMonth = month.slice(0, 3);
  return `${day} ${shortMonth.charAt(0).toUpperCase()}${shortMonth.slice(1)}`;
}

export function formatWeekday(isoDate: string) {
  return ptBrWeekdayFormatter.format(toUtcDate(isoDate));
}
