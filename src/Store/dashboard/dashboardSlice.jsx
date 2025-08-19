import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  GetTotalSalesAPI,
  GetTotalActiveUserAPI,
  GetTotalRechargeAPI,
  GetTotalTransactionsAPI,
  GetTotalPendingpaymentAPI,
} from "../../services/http";
import { toast } from "react-toastify";

// Async Thunks
export const fetchTotalSales = createAsyncThunk(
  "dashboard/fetchTotalSales",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetTotalSalesAPI(token);
      return response.data;
    } catch (error) {
      toast.error("Failed to fetch total sales");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const fetchTotalActiveUsers = createAsyncThunk(
  "dashboard/fetchTotalActiveUsers",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetTotalActiveUserAPI(token);
      // console.log("res: ", response);
      return response;
    } catch (error) {
      toast.error("Failed to fetch total active users");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const fetchTotalRecharge = createAsyncThunk(
  "dashboard/fetchTotalRecharge",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetTotalRechargeAPI(token);
      return response.data;
    } catch (error) {
      toast.error("Failed to fetch total recharge");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

// Add GetTotalTransactionsAPI async thunk
export const fetchTotalTransactions = createAsyncThunk(
  "dashboard/fetchTotalTransactions",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetTotalTransactionsAPI(token);
      return response.data;
    } catch (error) {
      toast.error("Failed to fetch total transactions");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);

export const fetchTotalPendingpayments = createAsyncThunk(
  "dashboard/fetchTotalPendingpayments",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetTotalPendingpaymentAPI(token);
      return response.data;
    } catch (error) {
      toast.error("Failed to fetch total transactions");
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);
// Slice
const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    totalSales: 0,
    totalActiveUsers: 0,
    postpaid: 0,
    prepaid: 0,
    pendingPostpaidPayments: 0,
    totalRecharge: 0,
    walletTransactions: 0,
    totalTransactions: 0,
    loading: false,
    error: null,
  },
  reducers: {
    setPostpaid: (state, action) => {
      state.postpaid = action.payload;
    },
    setPrepaid: (state, action) => {
      state.prepaid = action.payload;
    },
    setPendingPostpaidPayments: (state, action) => {
      state.pendingPostpaidPayments = action.payload;
    },
    setTotalRecharge: (state, action) => {
      state.totalRecharge = action.payload;
    },
    setWalletTransactions: (state, action) => {
      state.walletTransactions = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchTotalSales.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTotalSales.fulfilled, (state, action) => {
        state.totalSales = action.payload;
        state.loading = false;
      })
      .addCase(fetchTotalSales.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })

      // Total Active Users
      .addCase(fetchTotalActiveUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTotalActiveUsers.fulfilled, (state, action) => {
        state.totalActiveUsers = action.payload?.data;
        state.postpaid = action.payload?.postCount;
        state.prepaid = action.payload?.preCount;
        state.loading = false;
      })

      .addCase(fetchTotalActiveUsers.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })

      // Total Recharge
      .addCase(fetchTotalRecharge.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTotalRecharge.fulfilled, (state, action) => {
        state.totalRecharge = action.payload;
        state.loading = false;
      })
      .addCase(fetchTotalRecharge.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })

      // Total Transactions
      .addCase(fetchTotalTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTotalTransactions.fulfilled, (state, action) => {
        state.totalTransactions = action.payload;
        state.loading = false;
      })
      .addCase(fetchTotalTransactions.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })

      .addCase(fetchTotalPendingpayments.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTotalPendingpayments.fulfilled, (state, action) => {
        state.pendingPostpaidPayments = action.payload;
        state.loading = false;
      })
      .addCase(fetchTotalPendingpayments.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      });
  },
});

export const {
  setPostpaid,
  setPrepaid,
  setPendingPostpaidPayments,
  setTotalRecharge,
  setWalletTransactions,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
