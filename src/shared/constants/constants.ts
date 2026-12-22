import { UserIcon } from "../icon/UserIcon";

export const CITY_FILTER_DATA = ["Все города", "Москва", "Санкт-Петербург"];

export const WORK_SCHEDULE = {
  office: { label: "ОФИС", bg: "var(--color-ultra-light)", c: "dimmed" },
  remote: { label: "МОЖНО УДАЛЁННО", bg: "indigo.7", c: "white" },
  hybrid: { label: "ГИБРИД", bg: "black", c: "white" },
} as const;

export const navItems = [
  { id: "1", label: "Вакансии FE" },
  { id: "2", label: "Обо мне", icon: UserIcon },
];

export const VACANCIES_SLICE_NAME = "vacancies";
