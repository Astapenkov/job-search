import type { ReactNode } from "react";

type NavItem = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export type HeaderProps = {
  logo: string;
  dot: ReactNode;
  company: string;
  navItems: NavItem[];
  activeNavId: string;
  onNavChange: (id: string) => void;
};

export type PageHeaderProps = {
  headerName: string;
  pageInfo: string;
};

export type SearchBarProps = {
  iconInput: ReactNode;
  placeholderInput: string;
  buttonDescription: string;
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
};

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

export type VacanciesCardProps = {
  title: string;
  salary: string;
  experience: string;
  companyName: string;
  workSchedule: string;
  city: string;
  viewButton: ReactNode;
};

export type CityFilterProps = {
  placeholder: string;
  leftSection: ReactNode;
  city: string[];
  value: string | null;
  onChange: (value: string | null) => void;
};

export type SkillsFilterProps = {
  nameBlock: string;
  placeholder: string;
  skills: string[];
  onRemoveSkills: (skill: string) => void;
  onAddSkills: (skill: string) => void;
  stateSkill: string;
  setStateSkill: (value: string) => void;
  icon: ReactNode;
};

export type VacanciesParams = {
  search?: string;
  city?: string;
  skills?: string[];
  page?: number;
  limit?: number;
};
