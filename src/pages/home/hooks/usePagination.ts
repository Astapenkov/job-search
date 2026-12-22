import { setPage } from "../../../entities/vacancy/vacanciesSlice";
import { useAppDispatch, useAppSelector } from "../../../shared/redux/hooks";

export function usePagination() {
  const dispatch = useAppDispatch();

  const { page, totalPage } = useAppSelector((state) => state.vacancies);

  const handlePageChange = (newPage: number) => {
    dispatch(setPage(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { page, totalPage, handlePageChange };
}
