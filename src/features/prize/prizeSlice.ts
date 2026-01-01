import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import type { Gift } from "../../config/gifts";

export type PrizeState = {
  selectedGift: Gift | null;
};

const initialState: PrizeState = {
  selectedGift: null,
};

export const prizeSlice = createSlice({
  name: "prize",
  initialState,
  reducers: {
    setSelectedGift: (state, action: PayloadAction<Gift>) => {
      state.selectedGift = action.payload;
    },
    clearSelectedGift: (state) => {
      state.selectedGift = null;
    },
  },
});

export const { setSelectedGift, clearSelectedGift } = prizeSlice.actions;
export default prizeSlice.reducer;
