import {
  FaShoppingCart,
  FaUsers,
  FaWallet,
  FaCreditCard,
  FaMoneyBillWave,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTotalSales,
  fetchTotalActiveUsers,
  setPostpaid,
  setPrepaid,
  setPendingPostpaidPayments,
  setTotalRecharge,
  setWalletTransactions,
  fetchTotalRecharge,
  fetchTotalTransactions,
  fetchTotalPendingpayments,
} from "../../../Store/dashboard/dashboardSlice";
import { useEffect } from "react";

const DashboardCards = () => {
  const dispatch = useDispatch();

  const {
    totalSales,
    totalActiveUsers,
    postpaid,
    prepaid,
    pendingPostpaidPayments,
    totalRecharge,
    walletTransactions,
    loading,
    error,
    totalTransactions,
  } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchTotalSales());
    dispatch(fetchTotalActiveUsers());
    dispatch(fetchTotalRecharge());
    dispatch(fetchTotalTransactions());
    dispatch(fetchTotalPendingpayments());
  }, [dispatch]);
  const cards = [
    {
      title: "Total Sales",
      value: Math.floor(totalSales) || 0,
      icon: <FaShoppingCart className="text-base sm:text-xl md:text-2xl" />,
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Active Users",
      value: totalActiveUsers || 0,
      icon: <FaUsers className="text-base sm:text-xl md:text-2xl" />,
      color: "from-green-500 to-green-700",
      postpaid: postpaid,
      prepaid: prepaid,
    },
    {
      title: "Pending Postpaid Payments",
      value: Math.floor(pendingPostpaidPayments) || 0,
      icon: <FaCreditCard className="text-base sm:text-xl md:text-2xl" />,
      color: "from-yellow-500 to-yellow-700",
    },
    {
      title: "Total Recharge",
      value: Math.floor(totalRecharge) || 0,
      icon: <FaMoneyBillWave className="text-base sm:text-xl md:text-2xl" />,
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "Wallet Transactions",
      value: Math.floor(totalTransactions) || 0,
      icon: <FaWallet className="text-base sm:text-xl md:text-2xl" />,
      color: "from-red-500 to-red-700",
    },
  ];

  return (
    <div className="p-1 sm:p-4">
      <h1
        className="text-xl p-2 text-white font-bold border-b-4 pb-2"
        style={{
          backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
        }}
      >
        Dashboard
      </h1>
      <div className="grid grid-cols-1 mt-2 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <div key={index + 1} className="flex flex-col">
            <div
              className={`bg-gradient-to-br ${card.color} text-white rounded-xl shadow-md hover:shadow-lg transition duration-300 flex-col items-start gap-3 sm:gap-4 p-3 sm:p-4 md:p-5 min-h-[120px]`}
            >
              <div className="flex gap-3 sm:gap-4">
                <div className="bg-white/20 p-2 sm:p-3 rounded-full flex items-center justify-center min-w-[40px] min-h-[40px]">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold opacity-90 truncate">
                    {card.title}
                  </h3>
                  <p className="text-lg sm:text-xl font-bold truncate">
                    {card.value}
                  </p>
                </div>
              </div>

              <div>
                {card.title === "Active Users" && (
                  <div className="flex  justify-between mt-1 text-xs sm:text-sm">
                    <div className="flex items-center gap-1">
                      <FaCreditCard className="text-yellow-100" />
                      <span>Postpaid: {card.postpaid}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1 sm:mt-0">
                      <FaMoneyBillWave className="text-green-100" />
                      <span>Prepaid: {card.prepaid}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardCards;
