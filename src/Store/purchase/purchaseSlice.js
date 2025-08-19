// purchaseSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import {
  GetUserAPI,
  GetProductAPI,
  CreateManualPurchaseAPI,
} from "../../services/http";

// Thunks
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const response = await GetUserAPI(token);
    return response.data;
  }
);

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const res = await GetProductAPI(token);
    return res.data;
  }
);

export const ManualPurchase = createAsyncThunk(
  "products/ManualPurchase",
  async (userData, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await CreateManualPurchaseAPI(userData, token);

      // Check if API returns success: false
      if (!res?.success) {
        toast.error(res?.message || "Something went wrong");
        return thunkAPI.rejectWithValue(res);
      }

      toast.success(res?.message || "Purchase successful");
      thunkAPI.dispatch(fetchUsers());
      return res;
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message || error?.message || "An error occurred";
      toast.error(errorMsg);
      console.log("error", errorMsg);
      return thunkAPI.rejectWithValue(error?.response?.data || error);
    }
  }
);

// Initial State
const initialState = {
  customer: null,
  selectedProducts: [],
  productList: [],
  userList: [],
  totalAmount: 0,
  loading: false,
  showCustomer: false,
  error: null,
  notFound: false,
  Print: false,
  Balance: 0,
  Action: true,
};

// Slice
const purchaseSlice = createSlice({
  name: "purchase",
  initialState,
  reducers: {
    setProductList(state, action) {
      state.productList = action.payload;
    },
    setUserList(state, action) {
      state.userList = action.payload;
    },
    setAction(state, action) {
      state.Action = action.payload;
    },
    setPrint(state, action) {
      state.Print = action.payload;
    },
    findCustomer(state, action) {
      const { identifier } = action.payload;
      const idLower = String(identifier).toLowerCase();
      const found = state.userList.find(
        (c) =>
          String(c._id).toLowerCase() === idLower ||
          c.name.toLowerCase() === idLower ||
          String(c.mobile || c.number || "").toLowerCase() === idLower
      );
      state.customer = found || null;
      state.notFound = !found;
    },
    clearCustomerNotFound(state) {
      state.notFound = false;
    },
    setcustomer(state, action) {
      state.customer = action.payload;
    },
    setBalance(state, action) {
      state.Balance = action.payload;
    },
    addProduct(state, action) {
      const product = action.payload;
      const exists = state.selectedProducts.some((p) => p._id === product._id);
      if (!exists) {
        const defaultQty = 1;
        const total = Number((product.price * defaultQty).toFixed(2));
        state.selectedProducts.push({
          ...product,
          quantity: defaultQty,
          total,
        });
        state.totalAmount = state.selectedProducts.reduce(
          (sum, item) => sum + item.total,
          0
        );
      }
    },
    removeProduct(state, action) {
      const index = action.payload;
      state.selectedProducts.splice(index, 1);
      state.totalAmount = state.selectedProducts.reduce(
        (sum, item) => sum + item.total,
        0
      );
    },
    updateQuantity(state, action) {
      const { index, quantity } = action.payload;
      const product = state.selectedProducts[index];
      if (!product) return;

      const validQty = Math.max(parseFloat(quantity), 0.1);
      product.quantity = Number(validQty.toFixed(2));
      product.total = Number((product.price * product.quantity).toFixed(2));

      state.totalAmount = state.selectedProducts.reduce(
        (sum, item) => sum + item.total,
        0
      );
    },
    incrementQuantity(state, action) {
      const index = action.payload;
      const product = state.selectedProducts[index];
      if (!product) return;

      const step = 0.25;
      product.quantity = Number((product.quantity + step).toFixed(2));
      product.total = Number((product.price * product.quantity).toFixed(2));

      state.totalAmount = state.selectedProducts.reduce(
        (sum, item) => sum + item.total,
        0
      );
    },
    decrementQuantity(state, action) {
      const index = action.payload;
      const product = state.selectedProducts[index];
      if (!product) return;

      const step = 0.25;
      const newQty = Math.max(product.quantity - step, 0.25);
      product.quantity = Number(newQty.toFixed(2));
      product.total = Number((product.price * product.quantity).toFixed(2));

      state.totalAmount = state.selectedProducts.reduce(
        (sum, item) => sum + item.total,
        0
      );
    },
    clearProducts(state) {
      state.selectedProducts = [];
      state.totalAmount = 0;
      state.showCustomer = false;
    },
    setshowCustomer(state, action) {
      state.showCustomer = action.payload;
    },
    // setPrint(state, action) {
    //   state.Print = action.payload;
    // },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.userList = action.payload;
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productList = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.error = action.error.message;
        state.loading = false;
      })
      .addCase(ManualPurchase.pending, (state) => {
        state.loading = true;
      })
      .addCase(ManualPurchase.fulfilled, (state, action) => {
        state.loading = false;
        state.showCustomer = false;
        state.Print = true;
        state.Balance = action.payload.user.balance;
        state.Action = false;
      })
      .addCase(ManualPurchase.rejected, (state, action) => {
        state.error = action.payload?.message || "Something went wrong";
        state.loading = false;
      });
  },
});

export const {
  setProductList,
  setUserList,
  findCustomer,
  addProduct,
  removeProduct,
  updateQuantity,
  incrementQuantity,
  decrementQuantity,
  clearProducts,
  setshowCustomer,
  clearCustomerNotFound,
  setPrint,
  setcustomer,
  setBalance,
  setAction,
} = purchaseSlice.actions;

export default purchaseSlice.reducer;
