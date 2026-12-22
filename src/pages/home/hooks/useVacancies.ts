import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../shared/redux/hooks";
import { fetchVacancies } from "../../../entities/vacancy/vacanciesSlice";

export function useVacancies() {
  const dispatch = useAppDispatch();
  const { vacancies, city, loading, page, search, skills, error } =
    useAppSelector((state) => state.vacancies);

  useEffect(() => {
    dispatch(fetchVacancies({ search, city, skills, page }));
  }, [dispatch, search, city, skills, page]);

  return {
    vacancies,
    loading,
    error,
  };
}
