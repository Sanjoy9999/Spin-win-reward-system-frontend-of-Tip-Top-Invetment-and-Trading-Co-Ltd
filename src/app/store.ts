import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import wheelReducer from "../features/wheel/wheelSlice";
import prizeReducer from "../features/prize/prizeSlice";
import claimReducer from "../features/claim/claimSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    wheel: wheelReducer,
    prize: prizeReducer,
    claim: claimReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
