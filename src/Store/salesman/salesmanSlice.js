// src/redux/slices/salesmanSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateSalesmanAPI,
  DeleteUserAPI,
  GetSalesmanAPI,
  UpdateSalesmanAPI,
} from "../../services/http";
import { toast } from "react-toastify";

// Async thunks
export const fetchSalesmen = createAsyncThunk(
  "salesmen/fetchSalesmen",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const response = await GetSalesmanAPI(token);
    return response.data;
  }
);

export const addSalesman = createAsyncThunk(
  "salesmen/addSalesman",
  async (salesmanData, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await CreateSalesmanAPI(salesmanData, token);
      thunkAPI.dispatch(fetchSalesmen());
      toast.success(res?.message || "Salesman added successfully");
      return salesmanData;
    } catch (error) {
      console.error("Error in addSalesman:", error);
      const errorMessage =
        error?.response?.data?.message || "Failed to add salesman";
      toast.error(errorMessage);
      return thunkAPI.rejectWithValue(error?.response?.data || error);
    }
  }
);

export const updateSalesman = createAsyncThunk(
  "salesmen/updateSalesman",
  async ({ userId, userData }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await UpdateSalesmanAPI(userId, userData, token);
      thunkAPI.dispatch(fetchSalesmen()); // Corrected: call fetchSalesmen, not fetchUsers
      toast.success(res?.message || "Salesman updated successfully");
      return { userId, userData };
    } catch (error) {
      console.error("Error updating salesman:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to update salesman"
      );
      return thunkAPI.rejectWithValue(error?.response?.data || error);
    }
  }
);

export const deleteSalesman = createAsyncThunk(
  "salesmen/deleteSalesman",
  async (salesmanId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await DeleteUserAPI(salesmanId, token);
      thunkAPI.dispatch(fetchSalesmen());
      toast.success(res?.message || "Salesman deleted successfully");
      return salesmanId;
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to delete salesman"
      );
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  RowsPerPage: 10,
  Page: 0,
  salesmen: [],
  addSalesmanModalOpen: false,
  editSalesmanModalOpen: false,
  SearchTerm: "",
  SalesmanData: "",
  selectedSalesman: null,
  loading: false,
  error: null,
};

const salesmanSlice = createSlice({
  name: "salesmen",
  initialState,
  reducers: {
    setAddSalesmanModalOpen: (state, action) => {
      state.addSalesmanModalOpen = action.payload;
    },
    setEditSalesmanModalOpen: (state, action) => {
      state.editSalesmanModalOpen = action.payload;
    },
    setSelectedSalesman: (state, action) => {
      state.selectedSalesman = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.SearchTerm = action.payload;
    },
    setSalesmanData: (state, action) => {
      state.SalesmanData = action.payload;
    },
    setRowsPerPage: (state, action) => {
      state.RowsPerPage = action.payload;
    },
    setPage: (state, action) => {
      state.Page = action.payload;
    },
    setSalesmen: (state, action) => {
      state.salesmen = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSalesmen.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSalesmen.fulfilled, (state, action) => {
        state.loading = false;
        state.salesmen = action.payload;
      })
      .addCase(fetchSalesmen.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addSalesman.pending, (state) => {
        state.loading = true;
      })
      .addCase(addSalesman.fulfilled, (state) => {
        state.loading = false;
        state.addSalesmanModalOpen = false;
      })
      .addCase(addSalesman.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateSalesman.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateSalesman.fulfilled, (state) => {
        state.loading = false;
        state.editSalesmanModalOpen = false;
        state.selectedSalesman = null;
      })
      .addCase(updateSalesman.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteSalesman.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteSalesman.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteSalesman.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  setAddSalesmanModalOpen,
  setEditSalesmanModalOpen,
  setSelectedSalesman,
  setSearchTerm,
  setSalesmanData,
  setRowsPerPage,
  setPage,
  setSalesmen,
} = salesmanSlice.actions;

export default salesmanSlice.reducer;
