import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type DummyUser = {
  email: string;
  password: string;
};

const DUMMY_USERS: DummyUser[] = [
  { email: "user1@test.com", password: "password123" },
  { email: "user2@test.com", password: "password123" },
  { email: "user3@test.com", password: "password123" },
  { email: "user4@test.com", password: "password123" },
  { email: "user5@test.com", password: "password123" },
];

export type AuthState = {
  isAuthenticated: boolean;
  userEmail: string | null;
  error: string | null;
};

const initialState: AuthState = {
  isAuthenticated: false,
  userEmail: null,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequested: (
      state,
      action: PayloadAction<{ email: string; password: string }>
    ) => {
      const { email, password } = action.payload;
      const ok = DUMMY_USERS.some(
        (u) =>
          u.email.toLowerCase() === email.toLowerCase() &&
          u.password === password
      );

      if (!ok) {
        state.isAuthenticated = false;
        state.userEmail = null;
        state.error = "Invalid email or password.";
        return;
      }

      state.isAuthenticated = true;
      state.userEmail = email;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.userEmail = null;
      state.error = null;
    },
  },
});

export const { loginRequested, clearAuthError, logout } = authSlice.actions;
export default authSlice.reducer;
