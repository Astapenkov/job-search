import type { ReactNode } from "react";

export type VacanciesCardProps = {
  title: string;
  salary: string;
  experience: string;
  companyName: string;
  workSchedule: string;
  city: string;
  viewButton: ReactNode;
};
