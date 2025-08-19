import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  DeletedeleteManualPurchaseAPI,
  GetProductAPI,
  GetPurchaseAPI,
  UpdateManualPurchaseAPI,
} from "../../services/http";
import { toast } from "react-toastify";
export const fetchSalesData = createAsyncThunk(
  "sales/fetchSalesData",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetPurchaseAPI(token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
export const fetchItemsList = createAsyncThunk(
  "sales/fetchItemsList",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetProductAPI(token);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const UpdateManualPurchase = createAsyncThunk(
  "sales/UpdateManualPurchase",
  async ({ userId, userData }, thunkAPI) => {
    // console.log("dataAPI", userData);
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await UpdateManualPurchaseAPI(userId, userData, token);
      thunkAPI.dispatch(fetchSalesData());
      toast.success(res?.message || "ManualPurchase updated successfully");
      return { userId, userData };
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to update ManualPurchase"
      );
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
export const Deletesales = createAsyncThunk(
  "sales/Deletesales",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await DeletedeleteManualPurchaseAPI(userId, token);
      thunkAPI.dispatch(fetchSalesData());
      toast.success(res?.message || "sales deleted successfully");
      return userId;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete sales");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);
const salesHistorySlice = createSlice({
  name: "sales",
  initialState: {
    salesData: [],
    loading: false,
    error: null,
    ItemsList: [],
    isModalopen: false,
    UserData: "",
  },
  reducers: {
    SetModalopen: (state, action) => {
      state.isModalopen = action.payload;
    },
    setUserData: (state, action) => {
      state.UserData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalesData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSalesData.fulfilled, (state, action) => {
        state.loading = false;
        state.salesData = action.payload;
      })
      .addCase(fetchSalesData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchItemsList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemsList.fulfilled, (state, action) => {
        state.loading = false;
        state.ItemsList = action.payload;
      })
      .addCase(fetchItemsList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { SetModalopen, setUserData } = salesHistorySlice.actions;
export default salesHistorySlice.reducer;
