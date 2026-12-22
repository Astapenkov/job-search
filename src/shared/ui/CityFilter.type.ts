import type { ReactNode } from "react";

export type CityFilterProps = {
  placeholder: string;
  leftSection: ReactNode;
  city: string[];
  value: string | null;
  onChange: (value: string | null) => void;
};
