import { configureStore } from "@reduxjs/toolkit";
import { employeeSlice } from "../OwnComponents/employeeSlice";

export const store = configureStore({
  reducer: {
    employee: employeeSlice.reducer,
  },
});
