import { createSlice } from "@reduxjs/toolkit";
import { type IState } from "@/types/types";

const initialState: IState = { days: [] };

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {},
});

export default globalSlice.reducer;
export const {} = globalSlice.actions;
