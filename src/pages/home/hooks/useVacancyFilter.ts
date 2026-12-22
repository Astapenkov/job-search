import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../shared/redux/hooks";
import {
  addSkill,
  removeSkill,
  setCity,
  setSearch,
} from "../../../entities/vacancy/vacanciesSlice";

export function useVacancyFilter() {
  const dispatch = useAppDispatch();

  const { search, skills, city } = useAppSelector((state) => state.vacancies);

  const [inputValue, setInputValue] = useState(search);
  const [skillInput, setSkillInput] = useState("");

  const handleSearch = () => dispatch(setSearch(inputValue));
  const handleAddSkill = (skill: string) => dispatch(addSkill(skill));
  const handleRemoveSkill = (skill: string) => dispatch(removeSkill(skill));
  const handleCityChange = (val: string | null) => dispatch(setCity(val ?? ""));

  return {
    skills,
    city,
    inputValue,
    setInputValue,
    skillInput,
    setSkillInput,
    handleAddSkill,
    handleRemoveSkill,
    handleSearch,
    handleCityChange,
  };
}
