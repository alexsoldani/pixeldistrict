# Data Model

## TypeScript Interfaces

```ts
export type ServiceCategory =
  | "worship"
  | "prayer"
  | "sabbath-school"
  | "youth"
  | "special";

export interface ChurchServiceEvent {
  id: string;
  title: string;
  category: ServiceCategory;
  isoDate: string;
  displayDate: string;
  weekday: string;
  time: string;
  location: string;
  note?: string;
}

export interface ChurchServiceCalendar {
  title: "Agenda de Cultos";
  subtitle: "Pr. Alexandre Soldani";
  churchName: "Igreja Adventista do Sétimo Dia de Itatiaia";
  events: ChurchServiceEvent[];
}
```

## Sample Data

The following data uses 2026 dates so weekdays match the calendar. Event titles and labels are Brazilian Portuguese because they are visible website content.

```ts
export const churchServiceEvents: ChurchServiceEvent[] = [
  {
    id: "2026-05-20-culto-oracao",
    title: "Culto de Oração",
    category: "prayer",
    isoDate: "2026-05-20",
    displayDate: "20 Mai",
    weekday: "quarta-feira",
    time: "19h30",
    location: "Templo principal",
    note: "Momento de oração e estudo bíblico."
  },
  {
    id: "2026-06-07-culto-domingo",
    title: "Culto de Domingo",
    category: "worship",
    isoDate: "2026-06-07",
    displayDate: "07 Jun",
    weekday: "domingo",
    time: "19h00",
    location: "Templo principal"
  },
  {
    id: "2026-06-13-escola-sabatina",
    title: "Escola Sabatina",
    category: "sabbath-school",
    isoDate: "2026-06-13",
    displayDate: "13 Jun",
    weekday: "sábado",
    time: "09h00",
    location: "Templo principal"
  },
  {
    id: "2026-06-17-culto-oracao",
    title: "Culto de Oração",
    category: "prayer",
    isoDate: "2026-06-17",
    displayDate: "17 Jun",
    weekday: "quarta-feira",
    time: "19h30",
    location: "Templo principal"
  },
  {
    id: "2026-07-05-culto-domingo",
    title: "Culto de Domingo",
    category: "worship",
    isoDate: "2026-07-05",
    displayDate: "05 Jul",
    weekday: "domingo",
    time: "19h00",
    location: "Templo principal"
  },
  {
    id: "2026-07-11-culto-divino",
    title: "Culto Divino",
    category: "worship",
    isoDate: "2026-07-11",
    displayDate: "11 Jul",
    weekday: "sábado",
    time: "10h30",
    location: "Templo principal"
  },
  {
    id: "2026-07-15-culto-oracao",
    title: "Culto de Oração",
    category: "prayer",
    isoDate: "2026-07-15",
    displayDate: "15 Jul",
    weekday: "quarta-feira",
    time: "19h30",
    location: "Templo principal"
  },
  {
    id: "2026-08-02-culto-domingo",
    title: "Culto de Domingo",
    category: "worship",
    isoDate: "2026-08-02",
    displayDate: "02 Ago",
    weekday: "domingo",
    time: "19h00",
    location: "Templo principal"
  },
  {
    id: "2026-08-08-escola-sabatina",
    title: "Escola Sabatina",
    category: "sabbath-school",
    isoDate: "2026-08-08",
    displayDate: "08 Ago",
    weekday: "sábado",
    time: "09h00",
    location: "Templo principal"
  },
  {
    id: "2026-08-19-culto-oracao",
    title: "Culto de Oração",
    category: "prayer",
    isoDate: "2026-08-19",
    displayDate: "19 Ago",
    weekday: "quarta-feira",
    time: "19h30",
    location: "Templo principal"
  }
];
```

## Validation Rules

- `id` must be unique and stable.
- `title` is required and must be visible in Portuguese.
- `isoDate` must use `YYYY-MM-DD`.
- `displayDate` must use `DD MMM` with Portuguese month abbreviation.
- `weekday` must use a lowercase Brazilian Portuguese weekday.
- `time` must use 24-hour local format, such as `19h30`.
- `location` is required.
- `note` is optional and should be short.

## Formatting Rules

Use the `pt-BR` locale for any generated date labels. Month labels should be short and readable in badges.

Do not show raw ISO dates to users. Use ISO dates for sorting, validation, and machine-readable attributes.
