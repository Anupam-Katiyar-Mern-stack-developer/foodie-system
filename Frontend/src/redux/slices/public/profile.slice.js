
import { createSlice } from "@reduxjs/toolkit";
import { bootstrapUserAuth } from "../../thunks/public/auth.thunk";

const initialState = {
  profile: null,
  fetchLoading: false,
  updateLoading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "publicProfile",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(bootstrapUserAuth.pending, (state) => {
        state.fetchLoading = true;
        state.error = null;
      })

      .addCase(bootstrapUserAuth.fulfilled, (state, action) => {
        state.fetchLoading = false;
        state.profile = action.payload?.user;
        state.error = null;
      })

      .addCase(bootstrapUserAuth.rejected, (state, action) => {
        state.fetchLoading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default profileSlice.reducer;
