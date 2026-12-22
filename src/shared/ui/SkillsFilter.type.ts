import type { ReactNode } from "react";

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
