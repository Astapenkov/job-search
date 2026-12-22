import type { ReactNode } from "react";

export type SearchBarProps = {
  iconInput: ReactNode;
  placeholderInput: string;
  buttonDescription: string;
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
};
