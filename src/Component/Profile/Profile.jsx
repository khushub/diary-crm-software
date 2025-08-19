import React from "react";
import {
  FaUser,
  FaIdBadge,
  FaPhone,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaEdit,
  FaBell,
  FaWallet,
  FaMoneyCheckAlt,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  setIsEditing,
  setRechargeAmount,
  setCreditLimit,
  rechargeUser,
  updateUserProfile,
} from "../../Store/Profile/profileSlice";
import { toast } from "react-toastify";

function Profile({ user }) {
  const dispatch = useDispatch();
  const { Maxlimit, isEditing, error, rechargeAmount } = useSelector(
    (state) => state.profile
  );
  const [Limit, setLimit] = useState("");
  const handleLimitChange = (e) => {
    const value = e.target.value;
    setLimit(value);
    if (isNaN(value)) {
      toast.error("Limit must be a number");
      return;
    }

    if (Number(value) > 10000) {
      toast.error("Limit cannot be more than 10,000");
      return;
    }
    dispatch(setCreditLimit(value));
  };

  const toggleEdit = (user) => {
    if (isEditing) {
      if (Limit === "" || isNaN(Limit)) {
        toast.error("Please enter Amount");
        dispatch(setIsEditing(!isEditing));
        return;
      }

      const Data = {
        mobile: user.mobile,
        name: user.name,
        address: user.address,
        type: user.type,
        maxLimit: Limit,
      };
      const userId = user._id;
      dispatch(updateUserProfile({ userId, userData: Data }));
    }

    dispatch(setIsEditing(!isEditing));
    setLimit("");
  };

  // const sendReminder = () => {
  //   alert("Payment reminder sent!");
  // };

  const handleRecharge = (id) => {
    if (
      rechargeAmount === "" ||
      isNaN(rechargeAmount) ||
      Number(rechargeAmount) <= 0
    ) {
      dispatch(setRechargeAmount(""));
      return;
    }

    if (Number(rechargeAmount) > 10000) {
      toast.error("Recharge amount cannot be more than 10,000");
      return;
    }

    const data = {
      amount: rechargeAmount,
    };

    dispatch(rechargeUser({ userId: id, data }));
  };

  const [depositAmount, setDepositAmount] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    if (value <= user.maxLimit - user.balance && !isNaN(value)) {
      setDepositAmount(value);
    } else {
      toast.error(
        `Amount cannot exceed the maximum  of ${user.maxLimit - user.balance}`
      );
    }
  };
  const Deposite = (id) => {
    if (!depositAmount) {
      toast.error("Please enter Amount");
      return;
    }
    const data = {
      amount: depositAmount,
    };
    dispatch(rechargeUser({ userId: id, data }));
    setDepositAmount("");
  };
  return (
    <div className="shadow-2xl mt-3 rounded-2xl p-8 bg-white max-w-xxl mx-auto space-y-8">
      <div className="flex items-center gap-6 border-b pb-6">
        <img
          src={
            user.image ||
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnSA1zygA3rubv-VK0DrVcQ02Po79kJhXo_A&s"
          }
          alt="User"
          className="w-24 h-24 rounded-full object-cover border-4 border-blue-100 shadow-md"
        />
        <div>
          <h2 className="text-3xl font-bold text-gray-800">User Profile</h2>
          <p className="text-sm text-gray-500">Profile Overview</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-gray-700 mb-4">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Detail
            icon={<FaUser className="text-blue-500" />}
            label="Name"
            value={user.name}
          />
          <Detail
            icon={<FaIdBadge className="text-green-500" />}
            label="User ID"
            value={user.userId}
          />
          <Detail
            icon={<FaPhone className="text-yellow-500" />}
            label="Number"
            value={user.mobile}
          />
          <Detail
            icon={<FaMapMarkerAlt className="text-red-500" />}
            label="Address"
            value={user.address}
          />
          <Detail
            icon={<FaWallet className="text-purple-500" />}
            label="Account Type"
            value={user.type}
          />
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-gray-800 mb-6">
          Financial Info
        </h3>

        <div className="bg-gray-50 p-5 rounded-xl shadow-md flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center gap-4">
            <FaMoneyBillWave className="text-indigo-600 text-2xl" />
            <span className="font-semibold text-gray-700">
              {user.type.toLowerCase() === "postpaid"
                ? "Available Limit:"
                : "Balance:"}
            </span>
            <span className="text-gray-800 font-medium ml-2">
              {user.balance}
            </span>
          </div>
          {user.type.toLowerCase() === "postpaid" && (
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <FaMoneyBillWave className="text-indigo-600 text-2xl" />
              <span className="font-semibold text-gray-700">Max Limit:</span>
              <span className="text-gray-800 font-medium">
                {user?.maxLimit}
              </span>
            </div>
          )}
        </div>

        {user.type.toLowerCase() === "postpaid" && (
          <div className="mt-6">
            <div className="bg-gray-50 p-5 rounded-xl shadow-md flex flex-col sm:flex-row  sm:items-center justify-end gap-2">
              {isEditing && (
                <div className="flex items-center gap-4">
                  <FaMoneyBillWave className="text-indigo-600 text-2xl" />
                  <span className="font-semibold text-gray-700">Max Limit</span>
                  <input
                    type="text"
                    onChange={handleLimitChange}
                    className="ml-2 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:border-blue-300 w-40"
                  />
                </div>
              )}
              <div className="mt-4 sm:mt-0 flex gap-4">
                <button
                  onClick={() => toggleEdit(user)}
                  className="text-sm bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                >
                  <FaEdit className="inline-block mr-2" />
                  {isEditing ? "Save" : "Edit"}
                </button>
                {error && (
                  <div className="text-red-600 text-sm mt-1">{error}</div>
                )}
              </div>
            </div>

            <div className="flex items-center mt-6 gap-4">
              <input
                type="number"
                value={depositAmount}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:border-blue-300 w-40"
                placeholder="Enter amount"
              />
              <button
                onClick={() => Deposite(user?._id)}
                className="flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md transition"
              >
                <FaMoneyCheckAlt className="mr-3" />
                Deposit
              </button>
            </div>
          </div>
        )}

        {user.type.toLowerCase() === "prepaid" && (
          <div className="mt-6 bg-white p-6 rounded-lg shadow-lg">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <FaWallet className="text-green-600 text-2xl" />
                <input
                  type="text"
                  placeholder="Enter Recharge Amount"
                  value={rechargeAmount}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (Number(value) > 10000) {
                      toast.error("Recharge amount cannot be more than 10,000");
                      return;
                    }
                    dispatch(setRechargeAmount(value));
                  }}
                  className="border border-gray-300 rounded-lg px-4 py-3 w-full sm:w-64 focus:outline-none focus:ring focus:border-blue-300"
                />
              </div>
              <button
                onClick={() => handleRecharge(user._id)}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
              >
                Recharge
              </button>
            </div>
            {error && <div className="text-red-600 text-sm mt-3">{error}</div>}
          </div>
        )}

        {/* {user.type.toLowerCase() === "postpaid" && (
    <div className="text-center mt-6">
      <button
        onClick={sendReminder}
        className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition"
      >
        <FaBell className="mr-3" />
        Send Payment Reminder
      </button>
    </div>
  )} */}
      </div>
    </div>
  );
}

const Detail = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:bg-gray-50 transition">
    {icon}
    <div className="flex flex-col">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-gray-800 font-medium">{value}</span>
    </div>
  </div>
);

export default Profile;
