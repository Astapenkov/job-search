import type { Vacancies } from "../../../entities/vacancy/vacancy.type";

export type VacanciesListProps = {
  vacancies: Vacancies[];
  loading: boolean;
  error: string | null;
};
