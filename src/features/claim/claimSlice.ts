import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type ClaimPayload = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
};

export const submitClaimForm = createAsyncThunk(
  "claim/submitClaimForm",
  async (payload: ClaimPayload) => {
    // Frontend assignment: simulate an API request
    await new Promise((resolve) => setTimeout(resolve, 800));
    return payload;
  }
);

export type ClaimState = {
  loading: boolean;
  success: boolean;
};

const initialState: ClaimState = {
  loading: false,
  success: false,
};

export const claimSlice = createSlice({
  name: "claim",
  initialState,
  reducers: {
    resetClaim: (state) => {
      state.loading = false;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitClaimForm.pending, (state) => {
        state.loading = true;
        state.success = false;
      })
      .addCase(submitClaimForm.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(submitClaimForm.rejected, (state) => {
        state.loading = false;
        state.success = false;
      });
  },
});

export const { resetClaim } = claimSlice.actions;
export default claimSlice.reducer;
