import { configureStore, combineReducers } from "@reduxjs/toolkit";
import authReducer, { logout } from "./Auth/authSlice";
import userReducer from "./User/userSlice";
import productReducer from "./product/productSlice";
import profileReducer from "./Profile/profileSlice";
import purchaseReducer from "./purchase/purchaseSlice";
import salesmanReducer from "./salesman/salesmanSlice";
import dashboardReducer from "./dashboard/dashboardSlice";
import transactionReducer from "./transactionHistory/transactionHistorySlice";
import salesHistoryReducer from "./SalesHistory/salesHistorySlice";
import passwordReducer from "./Changepassword/changepassword.slice";
// 1. Combine all your slice reducers
const appReducer = combineReducers({
  auth: authReducer,
  users: userReducer,
  product: productReducer,
  profile: profileReducer,
  purchase: purchaseReducer,
  salesman: salesmanReducer,
  dashboard: dashboardReducer,
  transaction: transactionReducer,
  sales: salesHistoryReducer,
  password: passwordReducer,
});

const rootReducer = (state, action) => {
  if (action.type === logout.type) {
    state = undefined;
  }
  return appReducer(state, action);
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
