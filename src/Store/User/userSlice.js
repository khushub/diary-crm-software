import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  CreateUserAPI,
  GetUserAPI,
  UpdateUserAPI,
  DeleteUserAPI,
} from "../../services/http";
import { toast } from "react-toastify";

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    const response = await GetUserAPI(token);
    return response.data;
  }
);
export const addUser = createAsyncThunk(
  "users/addUser",
  async (userData, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await CreateUserAPI(userData, token);
      thunkAPI.dispatch(fetchUsers());
      toast.success(res?.message || "User added successfully");
      return userData;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add user");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/updateUser",
  async ({ userId, userData }, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await UpdateUserAPI(userId, userData, token);
      thunkAPI.dispatch(fetchUsers());
      toast.success(res?.message || "User updated successfully");
      return { userId, userData };
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update user");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (userId, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
      const res = await DeleteUserAPI(userId, token);
      thunkAPI.dispatch(fetchUsers());
      toast.success(res?.message || "User deleted successfully");
      return userId;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete user");
      return thunkAPI.rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  RowsPerPage: 10,
  Page: 0,
  users: [],
  addUserModalOpen: false,
  editUserModalOpen: false,
  SearchTerm: "",
  UserData: "",
  selectedUser: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setAddUserModalOpen: (state, action) => {
      state.addUserModalOpen = action.payload;
    },
    setEditUserModalOpen: (state, action) => {
      state.editUserModalOpen = action.payload;
    },
    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    setSearchTerm: (state, action) => {
      state.SearchTerm = action.payload;
    },
    setUserData: (state, action) => {
      state.UserData = action.payload;
    },
    setRowsPerPage: (state, action) => {
      state.RowsPerPage = action.payload;
    },
    setPage: (state, action) => {
      state.Page = action.payload;
    },
    setusers: (state, action) => {
      state.users = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(addUser.fulfilled, (state) => {
        state.loading = false;
        state.addUserModalOpen = false;
      })
      .addCase(addUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled, (state) => {
        state.loading = false;
        state.editUserModalOpen = false;
        state.selectedUser = null;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  setAddUserModalOpen,
  setEditUserModalOpen,
  setSelectedUser,
  setSearchTerm,
  setUserData,
  setRowsPerPage,
  setPage,
  setusers,
  setToken,
} = userSlice.actions;

export default userSlice.reducer;
