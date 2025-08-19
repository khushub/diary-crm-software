// Purchase.js
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "../../Component/Breadcrumb/Breadcrumb";
import { Button } from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import {
  fetchUsers,
  fetchProducts,
  findCustomer,
  clearProducts,
  setshowCustomer,
  clearCustomerNotFound,
} from "../../Store/purchase/purchaseSlice";
import PurchaseCard from "../../Component/Cards/PurchaseCard/PurchaseCard";
import PurchaseProductslist from "../../Component/PurchaseProductslist/PurchaseProductslist";
import PurchaseProductModal from "../../Component/Modal/PurchaseProductModal/PurchaseProductModal";

function Purchase() {
  const dispatch = useDispatch();
  const {
    customer,
    userList,
    productList,
    loading,
    error,
    selectedProducts,
    totalAmount,
    showCustomer,
    notFound,
  } = useSelector((state) => state.purchase);

  const [activeTab, setActiveTab] = useState("Purchase-Items");
  const [customerInput, setCustomerInput] = useState("");
  const [errors, setErrors] = useState({});
  const [showModal, setshowModal] = useState(false);
  // Fetch users and products on component load
  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchProducts());
  }, [dispatch]);

  // Handle Find button click
  const handleFindCustomer = () => {
    if (!customerInput.trim()) {
      setErrors({ customerId: "Please enter a Customer ID or Name" });
      return;
    }
    setErrors({});
    dispatch(findCustomer({ identifier: customerInput }));
    setCustomerInput("");
    dispatch(setshowCustomer(true));
  };

  return (
    <div className="w-full p-2 sm:p-4">
      <Breadcrumb />

      <div className="flex mt-2 mb-2 bg-gradient-to-tr from-[#032e43] to-[#04739a] border-b text-white">
        <button
          className={`px-6 py-3 text-sm font-semibold transition ${
            activeTab === "Purchase-Items" ? "" : "hover:text-blue-500"
          }`}
          onClick={() => setActiveTab("Purchase-Items")}
        >
          Purchase-Items
        </button>
        {/* <button
          className={`px-6 py-3 relative text-sm font-semibold transition ${
            activeTab === "Notification" ? "" : "hover:text-blue-500"
          }`}
          onClick={() => setActiveTab("Notification")}
        >
          <span className="absolute top-[10px] right-[2px] bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            3
          </span>
          Purchase Request
        </button> */}
      </div>

      {activeTab === "Notification" ? (
        <div>{/* PurchaseRequest Component */}</div>
      ) : (
        <div>
          <div
            className="flex justify-between items-center text-xl p-2 text-white font-bold border-b-4 pb-2"
            style={{
              backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
            }}
          >
            <h1>Purchase-Items</h1>
          </div>

          <div className="space-y-4 pt-5">
            <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full items-center">
              <div className="relative w-full sm:w-auto">
                <input
                  type="text"
                  id="customerId"
                  placeholder=""
                  value={customerInput}
                  onChange={(e) => {
                    setCustomerInput(e.target.value);
                    if (notFound) {
                      dispatch(clearCustomerNotFound());
                    }
                  }}
                  className={`peer w-full rounded-lg border px-4 py-2 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.customerId ? "border-red-500" : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="customerId"
                  className="absolute left-4 -top-2 bg-gray-100 px-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Customer ID
                </label>
                {!errors.customerId && notFound && (
                  <div className="text-red-500 text-sm">Customer not found</div>
                )}
              </div>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={handleFindCustomer}
                disabled={selectedProducts.length > 0}
              >
                Find
              </button>
            </div>
          </div>
          {customer && showCustomer && (
            <div className="mt-4  p-2 border rounded bg-green-50 flex justify-between items-center">
              <p className="text-green-700 font-medium">
                Found Customer: {customer.name} (ID: {customer._id})
              </p>
              <button
                className="ml-4 bg-red-500 text-white text-sm px-3 py-1 rounded hover:bg-red-600"
                onClick={() => dispatch(setshowCustomer(false))}
              >
                Remove
              </button>
            </div>
          )}

          <div className="w-full">
            <div
              className={`grid gap-4 ${
                selectedProducts.length > 0
                  ? "custom:grid-cols-[60%_40%]"
                  : "custom:grid-cols-1"
              } grid-cols-1`}
            >
              <div className="  shadow-white rounded">
                <PurchaseProductslist />
              </div>

              {selectedProducts.length > 0 && (
                <div className="bg-gray-100 p-4 shadow rounded">
                  <h2
                    className="text-md p-2 text-white font-bold border-b-4 pb-2"
                    style={{
                      backgroundImage:
                        "linear-gradient(261deg, #032e43, #04739a)",
                    }}
                  >
                    Selected Product Details
                  </h2>

                  {customer && (
                    <div className="bg-sky-100 p-2 flex flex-col gap-1 text-sm">
                      <div className="flex gap-2">
                        <span className="text-blue-500">{customer.name}</span>
                        <span>{customer._id}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-blue-500">Balance</span>
                        <span>{customer.balance}</span>
                      </div>
                    </div>
                  )}

                  <div className="bg-white p-2 text-black flex justify-between font-semibold">
                    <span>Cart</span>
                    <span className="text-black-300">
                      claer all
                      <DeleteSweepIcon
                        fontSize="small"
                        className="cursor-pointer text-red-500 hover:text-red-700"
                        titleAccess="Clear All"
                        onClick={() => {
                          dispatch(clearProducts());
                        }}
                      />
                    </span>
                  </div>
                  {selectedProducts.map((_, index) => (
                    <div key={index}>
                      <PurchaseCard index={index} />
                    </div>
                  ))}

                  <div className="text-start font-bold text-lg text-green-700 mt-4">
                    Total Amount: ₹{totalAmount.toFixed(2)}
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    {/* Cash Button */}
                    <Button
                      variant="contained"
                      color="success"
                      size="small"
                      onClick={() => {
                        setshowModal(true);
                      }}
                      disabled={customer}
                      sx={{
                        fontSize: { xs: "10px", sm: "12px" },
                        padding: { xs: "4px 8px", sm: "4px 10px" },
                      }}
                    >
                      Cash
                    </Button>

                    {/* Wallet Button */}
                    <Button
                      variant="contained"
                      color="primary"
                      size="small"
                      onClick={() => setshowModal(true)}
                      sx={{
                        fontSize: { xs: "10px", sm: "12px" },
                        padding: { xs: "4px 8px", sm: "4px 10px" },
                      }}
                      disabled={!customer}
                    >
                      Wallet
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {showModal && (
        <PurchaseProductModal
          isOpen={showModal}
          onClose={() => setshowModal(false)}
        />
      )}
    </div>
  );
}

export default Purchase;
