import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { UpdaterPasswordAPI } from "../../services/http";

// Change Password API thunk
export const changePassword = createAsyncThunk(
  "password/changePassword",
  async ({ userId, data }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await UpdaterPasswordAPI(userId, data, token);
      toast.success(response?.message || "Password changed successfully");
      return response;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Password change failed");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

const changePasswordSlice = createSlice({
  name: "password",
  initialState: {
    showModal: false,
    loading: false,
    error: "",
    success: false,
    Id: null,
  },
  reducers: {
    setShowModal: (state, action) => {
      state.showModal = action.payload;
    },
    setId: (state, action) => {
      state.Id = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Password change failed";
      });
  },
});

export const { setShowModal, setId } = changePasswordSlice.actions;
export default changePasswordSlice.reducer;
