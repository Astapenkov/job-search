import { configureStore } from "@reduxjs/toolkit";
import vacanciesReducer from "../../entities/vacancy/vacanciesSlice";

export const store = configureStore({
  reducer: {
    vacancies: vacanciesReducer,
  },
});

declare global {
  type RootState = ReturnType<typeof store.getState>;
  type AppDispatch = typeof store.dispatch;
}
