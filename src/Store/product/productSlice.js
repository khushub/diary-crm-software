import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateProductAPI,
  DeleteProductAPI,
  GetProductAPI,
  UpdateProductAPI,
} from "../../services/http";
import { toast } from "react-toastify";

// Fetch Products
export const fetchProducts = createAsyncThunk(
  "product/fetch",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const res = await GetProductAPI(token);
    return res.data;
  }
);

// Add Product
export const createProduct = createAsyncThunk(
  "product/add",
  async (productData, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await CreateProductAPI(productData, token);
      thunkAPI.dispatch(fetchProducts());
      toast.success(res?.message || "Product added successfully");
      return productData;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add product");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Edit Product
export const editProduct = createAsyncThunk(
  "product/edit",
  async ({ id, data }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;

    try {
      const formData = data;

      const res = await UpdateProductAPI(id, formData, token);

      thunkAPI.dispatch(fetchProducts());
      toast.success(res?.message || "Product updated successfully");

      return { id, data };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update product");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

// Delete Product
export const removeProduct = createAsyncThunk(
  "product/delete",
  async (id, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await DeleteProductAPI(id, token);
      thunkAPI.dispatch(fetchProducts());
      toast.success(res?.message || "Product deleted successfully");
      return id;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete product");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  items: [],
  addProductModalOpen: false,
  editProductModalOpen: false,
  SearchTerm: "",
  selectedProduct: null,
  loading: false,
  error: null,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setAddProductModalOpen: (state, action) => {
      state.addProductModalOpen = action.payload;
    },
    setEditProductModalOpen: (state, action) => {
      state.editProductModalOpen = action.payload;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.SearchTerm = action.payload;
    },
    setitems: (state, action) => {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
        state.addProductModalOpen = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(editProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(editProduct.fulfilled, (state) => {
        state.loading = false;
        state.editProductModalOpen = false;
        state.selectedProduct = null;
      })
      .addCase(editProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(removeProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(removeProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(removeProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  setAddProductModalOpen,
  setEditProductModalOpen,
  setSelectedProduct,
  setSearchTerm,
  setitems,
} = productSlice.actions;

export default productSlice.reducer;
