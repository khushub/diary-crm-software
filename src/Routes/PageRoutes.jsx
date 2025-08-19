import React from "react";
import { Route, Routes, Navigate, Outlet } from "react-router-dom";
import Login from "../Pages/Auth/Login";
import Home from "../Pages/Home/home";
import Dashboard from "../Pages/Dashboard/Dashboard";
import UserList from "../Pages/UserList/UserList";
import Productlist from "../Pages/Productlist/Productlist";
import UserProfile from "../Pages/UserProfile/Userprofile";
import Purchase from "../Pages/Purchase/Purchase";
import Salesman from "../Pages/Salesman/Salesman";
import { useSelector } from "react-redux";
import ChangePassword from "../Pages/ChangePassword/ChangePassword";
import TransactionHistory from "../Pages/TransactionHistory/TransactionHistory";
import SalesHistory from "../Pages/SalesHistory/SalesHistory";
function PageRoutes() {
  const token = useSelector((state) => state.auth.token);
  const user = useSelector((state) => state.auth.user);
  const isAdmin = user?.role === "Admin";

  const isAuthenticated = () => {
    return !!token;
  };

  const PrivateRoute = () => {
    return isAuthenticated() ? <Outlet /> : <Navigate to="/login" />;
  };

  const PublicRoute = () => {
    if (!isAuthenticated()) return <Outlet />;
    return isAdmin ? <Navigate to="/dashboard" /> : <Navigate to="/purchase" />;
  };

  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route element={<Home />}>
          <Route
            index
            element={
              <Navigate to={isAdmin ? "/dashboard" : "/purchase"} replace />
            }
          />
          <Route
            path="/dashboard"
            element={isAdmin ? <Dashboard /> : <Navigate to="/purchase" />}
          />
          <Route path="/products" element={<Productlist />} />
          <Route path="/purchase" element={<Purchase />} />
          <Route path="/changepassword" element={<ChangePassword />} />
          {isAdmin && (
            <>
              <Route path="/userlist" element={<UserList />} />
              <Route path="/userprofile/:userId" element={<UserProfile />} />
              <Route path="/salesman" element={<Salesman />} />
              <Route path="/salesHistory" element={<SalesHistory />} />
              <Route
                path="/transactionhistory"
                element={<TransactionHistory />}
              />
            </>
          )}
        </Route>
      </Route>
    </Routes>
  );
}

export default PageRoutes;
