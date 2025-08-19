import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import {
  GetUserByIdAPI,
  ManualPaymentAPI,
  GetPurchaseByUserIdAPI,
  GetPaymentByUserIdAPI,
  UpdateUserAPI,
} from "../../services/http";

// Fetch user data
export const fetchUserDataById = createAsyncThunk(
  "profile/fetchUserDataById",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetUserByIdAPI(userId, token);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "User fetch failed");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

// Recharge user
export const rechargeUser = createAsyncThunk(
  "profile/rechargeUser",
  async ({ userId, data }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await ManualPaymentAPI(userId, data, token);
      toast.success(response?.message || "Recharge successful");
      const updatedUserResponse = await GetUserByIdAPI(userId, token);
      thunkAPI.dispatch(fetchPaymentsByUserId(userId));
      return {
        userId,
        amount: data.amount,
        user: updatedUserResponse.data,
      };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Recharge failed");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

// Fetch purchase by user ID
export const fetchPurchasesByUserId = createAsyncThunk(
  "profile/fetchPurchasesByUserId",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetPurchaseByUserIdAPI(userId, token);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Purchases fetch failed");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

// Fetch Payment by user ID
export const fetchPaymentsByUserId = createAsyncThunk(
  "profile/fetchPaymentsByUserId",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const response = await GetPaymentByUserIdAPI(userId, token);
      return response.data;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Payment fetch failed");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

// Corrected spelling + corrected dispatch
export const updateUserProfile = createAsyncThunk(
  "profile/updateUserProfile",
  async ({ userId, userData }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await UpdateUserAPI(userId, userData, token);
      toast.success(res?.message || "User updated successfully");
      await thunkAPI.dispatch(fetchUserDataById(userId));
      return { userId, userData };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update user");
      return thunkAPI.rejectWithValue(error?.response?.data?.message);
    }
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    creditLimit: 0,
    isEditing: false,
    error: "",
    rechargeAmount: "",
    user: null,
    purchases: [],
    loading: false,
    payments: [],
    Maxlimit: 0,
  },
  reducers: {
    setIsEditing: (state, action) => {
      state.isEditing = action.payload;
    },
    setRechargeAmount: (state, action) => {
      state.rechargeAmount = action.payload;
    },
    setCreditLimit: (state, action) => {
      state.creditLimit = action.payload;
      if (state.user) {
        state.user.creditLimit = action.payload;
      }
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.creditLimit = action.payload?.creditLimit || 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserDataById.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchUserDataById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.creditLimit = action.payload?.creditLimit || 0;
        state.Maxlimit = action.payload?.maxLimit || 0;
      })
      .addCase(fetchUserDataById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "User fetch failed";
      })

      .addCase(rechargeUser.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(rechargeUser.fulfilled, (state, action) => {
        const { amount, user } = action.payload;
        state.creditLimit = state.creditLimit + parseFloat(amount);
        state.rechargeAmount = "";
        state.isEditing = false;
        state.user = user;
        state.loading = false;
      })
      .addCase(rechargeUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Recharge failed";
      })

      .addCase(fetchPurchasesByUserId.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchPurchasesByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.purchases = action.payload;
      })
      .addCase(fetchPurchasesByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Purchases fetch failed";
      })

      .addCase(fetchPaymentsByUserId.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchPaymentsByUserId.fulfilled, (state, action) => {
        state.loading = false;
        state.payments = action.payload;
      })
      .addCase(fetchPaymentsByUserId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Payments fetch failed";
      })

      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(updateUserProfile.fulfilled, (state) => {
        state.loading = false;
        state.isEditing = false;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update user";
      });
  },
});

export const { setIsEditing, setRechargeAmount, setCreditLimit, setUser } =
  profileSlice.actions;

export default profileSlice.reducer;
