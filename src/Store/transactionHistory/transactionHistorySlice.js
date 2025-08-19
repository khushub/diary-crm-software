// src/redux/slices/transactionHistorySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  DeleteManualPaymentAPI,
  GetPaymentAPI,
  UpdateManualPaymentAPI,
} from "../../services/http";
import { toast } from "react-toastify";
export const fetchTransactionData = createAsyncThunk(
  "transaction/fetchTransactionData",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetPaymentAPI(token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const Updatetransaction = createAsyncThunk(
  "transaction/updatetransaction",
  async ({ userId, userData }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await UpdateManualPaymentAPI(userId, userData, token);
      thunkAPI.dispatch(fetchTransactionData());
      toast.success(res?.message || "transaction updated successfully");
      return { userId, userData };
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update transaction"
      );
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const Deletetransaction = createAsyncThunk(
  "transaction/Deletetransaction",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await DeleteManualPaymentAPI(userId, token);
      thunkAPI.dispatch(fetchTransactionData());
      toast.success(res?.message || "transaction deleted successfully");
      return userId;
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete transaction"
      );
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
const transactionHistorySlice = createSlice({
  name: "transaction",
  initialState: {
    transitionData: [],
    loading: false,
    error: null,
    isShowModal: false,
    UserData: "",
  },
  reducers: {
    SetisShowModal: (state, action) => {
      state.isShowModal = action.payload;
    },
    setUserData: (state, action) => {
      state.UserData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactionData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactionData.fulfilled, (state, action) => {
        state.loading = false;
        state.transitionData = action.payload;
      })
      .addCase(fetchTransactionData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { SetisShowModal, setUserData } = transactionHistorySlice.actions;
export default transactionHistorySlice.reducer;
