export type Vacancies = {
  id: number;
  company_name: string;
  name: string;
  city: string;
  salary: string;
  published_at: string;
  short_description: string;
  space: string;
  skills: string;
  experience: string;
};

export type VacanciesResponse = {
  success: boolean;
  jobs: Vacancies[];
  pagination: {
    currentPage: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
    itemsPerPage: number;
    totalItems: number;
    totalPages: number;
  };
};

export type VacanciesParams = {
  search?: string;
  city?: string;
  skills?: string[];
  page?: number;
  limit?: number;
};
