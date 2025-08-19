import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { FaUser, FaExchangeAlt, FaShoppingCart } from "react-icons/fa";
import Profile from "../../Component/Profile/Profile";
import Loader from "../../Component/Loader/Loader";
import {
  fetchPaymentsByUserId,
  fetchPurchasesByUserId,
  fetchUserDataById,
} from "../../Store/Profile/profileSlice";
import Breadcrumb2 from "../../Component/Breadcrumb2/Breadcrumb2";
import UserRechargeHistory from "../../Component/UserRechargeHistory/UserRechargeHistory";
import UserPurchaseHistory from "../../Component/UserPurchaseHistory/UserPurchaseHistory";

const UserProfile = () => {
  const { userId } = useParams();
  const dispatch = useDispatch();
  const { user, loading, purchases, payments } = useSelector(
    (state) => state.profile
  );
  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserDataById(userId));
    }
  }, [userId, dispatch]);

  useEffect(() => {
    if (userId && activeTab !== "Recharge") {
      dispatch(fetchPurchasesByUserId(userId));
    }
  }, [userId, activeTab, dispatch]);
  useEffect(() => {
    if (userId && activeTab !== "PurchaseHistory") {
      dispatch(fetchPaymentsByUserId(userId));
    }
  }, [userId, activeTab, dispatch]);

  if (!user) {
    return (
      <div className="text-center p-4 text-red-600">
        No user data available.
      </div>
    );
  }

  return (
    <div>
      {loading && <Loader />}
      <div className="rounded-2xl overflow-hidden p-3">
        <Breadcrumb2 />

        <h1
          className="text-xl p-2 text-white font-bold border-b-4 pb-2"
          style={{
            backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
          }}
        >
          User Profile
        </h1>

        {/* Tabs */}
        <div className="flex mt-2 bg-gradient-to-tr from-[#032e43] to-[#04739a] border-b text-white">
          <button
            className={`px-6 py-3 text-sm font-semibold transition ${
              activeTab === "profile"
                ? "text-yellow-400"
                : "hover:text-blue-300"
            }`}
            onClick={() => setActiveTab("profile")}
          >
            <FaUser className="inline mr-2" />
            Profile
          </button>
          <button
            className={`px-6 py-3 text-sm font-semibold transition ${
              activeTab === "transaction"
                ? "text-yellow-400"
                : "hover:text-blue-300"
            }`}
            onClick={() => setActiveTab("Recharge")}
          >
            <FaExchangeAlt className="inline mr-2" />
            Recharge History
          </button>
          <button
            className={`px-6 py-3 text-sm font-semibold transition ${
              activeTab === "sales" ? "text-yellow-400" : "hover:text-blue-300"
            }`}
            onClick={() => setActiveTab("PurchaseHistory")}
          >
            <FaShoppingCart className="inline mr-2" />
            Purchase History
          </button>
        </div>

        {/* Tab Content */}
        <div className="">
          {activeTab === "profile" && <Profile user={user} />}

          {activeTab === "Recharge" && <UserRechargeHistory Data={payments} />}

          {activeTab === "PurchaseHistory" && (
            <UserPurchaseHistory user={user} Data={purchases} />
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
