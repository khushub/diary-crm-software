import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { UserLoginAPI } from "../../services/http";
import { toast } from "react-toastify";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await UserLoginAPI(credentials);

      if (!response || !response.data) {
        throw new Error("Invalid response from server");
      }

      const { token, doc } = response.data;

      localStorage.setItem("ID_TOKEN", token);
      localStorage.setItem("USER_DATA", JSON.stringify(doc));
      toast.success(response?.message || "Login successful!");

      return { token, doc };
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error.message || "Login failed"
      );
      return rejectWithValue(
        error?.response?.data || error.message || "An error occurred"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("USER_DATA")) || null,
    token: localStorage.getItem("ID_TOKEN") || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      state.error = null;
      localStorage.removeItem("ID_TOKEN");
      localStorage.removeItem("USER_DATA");
      
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.doc;
        state.token = action.payload.token;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
