import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

import { WHEEL_SECTIONS } from "../../config/wheel";

export type WheelResult = {
  index: number;
  type: "GIFT" | "NO_WIN";
  giftId?: 1 | 2 | 3 | 4;
};

export type WheelState = {
  spinning: boolean;
  targetIndex: number | null;
  result: WheelResult | null;
};

const initialState: WheelState = {
  spinning: false,
  targetIndex: null,
  result: null,
};

export const wheelSlice = createSlice({
  name: "wheel",
  initialState,
  reducers: {
    startSpin: (state, action: PayloadAction<{ targetIndex: number }>) => {
      if (state.spinning) return;
      state.spinning = true;
      state.targetIndex = action.payload.targetIndex;
      state.result = null;
    },
    finishSpin: (state) => {
      if (state.targetIndex === null) return;

      const index = state.targetIndex;
      const section = WHEEL_SECTIONS[index];

      state.result =
        section.type === "GIFT"
          ? {
              index,
              type: "GIFT",
              giftId: section.giftId,
            }
          : {
              index,
              type: "NO_WIN",
            };

      state.spinning = false;
      state.targetIndex = null;
    },
    resetWheel: (state) => {
      state.spinning = false;
      state.targetIndex = null;
      state.result = null;
    },
  },
});

export const { startSpin, finishSpin, resetWheel } = wheelSlice.actions;
export default wheelSlice.reducer;
