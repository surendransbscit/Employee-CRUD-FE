import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./employeeSlice";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    employees: employeeReducer,
    auth: authReducer,
  },
});
