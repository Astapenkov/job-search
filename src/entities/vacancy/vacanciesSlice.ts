import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Vacancies, VacanciesParams } from "./vacancy.type";
import { getVacancies } from "./vacanciesApi";
import { VACANCIES_SLICE_NAME } from "../../shared/constants/constants";

type VacanciesState = {
  vacancies: Vacancies[];
  skills: string[];
  search: string;
  loading: boolean;
  error: string | null;
  city: string;
  page: number;
  totalPage: number;
};

const initialState: VacanciesState = {
  vacancies: [],
  skills: ["JavaScript", "React", "Redux", "Python"],
  search: "",
  loading: false,
  error: null,
  city: "",
  page: 1,
  totalPage: 1,
};

export const fetchVacancies = createAsyncThunk(
  `${VACANCIES_SLICE_NAME}/fetchVacancies`,
  async function (params: VacanciesParams) {
    const data = await getVacancies(params);
    return data;
  },
);

const vacanciesSlice = createSlice({
  name: "vacancies",
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    addSkill(state, action: PayloadAction<string>) {
      state.page = 1;
      const exists = state.skills.some(
        (s) => s.toLowerCase() === action.payload.toLowerCase(),
      );
      if (!exists) {
        state.skills.push(action.payload);
      }
    },
    removeSkill(state, action: PayloadAction<string>) {
      state.page = 1;
      state.skills = state.skills.filter((s) => s !== action.payload);
    },
    setCity(state, action: PayloadAction<string>) {
      state.page = 1;
      state.city = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVacancies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchVacancies.fulfilled, (state, action) => {
        state.loading = false;
        state.vacancies = action.payload.jobs;
        state.totalPage = action.payload.pagination.totalPages;
      })
      .addCase(fetchVacancies.rejected, (state) => {
        state.loading = false;
        state.error = "Ошибка загрузки вакансий";
      });
  },
});

export default vacanciesSlice.reducer;
export const { setSearch, addSkill, removeSkill, setCity, setPage } =
  vacanciesSlice.actions;
