import type { VacanciesParams, VacanciesResponse } from "./vacancy.type";
import { apiBaseHttp } from "../../shared/api/api";

export async function getVacancies(params: VacanciesParams = {}) {
  const searchParams: Record<string, string | number> = {};

  if (params.search?.trim()) {
    searchParams.search = params.search.trim();
  }

  if (params.city && params.city !== "Все города") {
    searchParams.city = params.city;
  }

  if (params.skills && params.skills.length > 0) {
    searchParams.skills = params.skills.join(",");
  }

  if (params.page) {
    searchParams.page = params.page;
  }

  searchParams.limit = params.limit ?? 10;

  const response = await apiBaseHttp
    .get<VacanciesResponse>("jobs", { searchParams })
    .json();
  return response;
}
