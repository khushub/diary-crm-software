import React, { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { UpdateManualPurchase } from "../../../Store/SalesHistory/salesHistorySlice";

const EditPurchasehistory = ({ isOpen, onClose, userData }) => {
  console.log("data", userData);
  const [showDetails, setShowDetails] = useState(true);
  const [items, setItems] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState("");
  const ItemsList = useSelector((state) => state.sales.ItemsList);
  const dispatch = useDispatch();

  useEffect(() => {
    if (userData?.items) {
      setItems(userData.items.map((item) => ({ ...item })));
    }
  }, [userData]);

  if (!isOpen || !userData) return null;

  const toggleDetails = () => setShowDetails(!showDetails);

  const isValidQuantity = (q) => !isNaN(q) && q > 0;

  const handleQuantityChange = (index, value) => {
    let val = parseFloat(value);
    const updatedItems = [...items];

    if (isNaN(val) || val <= 0) {
      updatedItems[index].quantity = "";
    } else {
      updatedItems[index].quantity = val;
    }

    setItems(updatedItems);
  };

  const handleRemoveClick = (index) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  const handleAddItem = () => {
    const selected = ItemsList.find((item) => item._id === selectedItemId);
    if (!selected) return;

    const alreadyExists = items.some(
      (existingItem) => existingItem.productId._id === selected._id
    );

    if (alreadyExists) {
      toast.error("Item already in the purchase list!");
      return;
    }

    setItems([
      ...items,
      {
        productId: selected,
        quantity: 1,
        price: selected.price,
      },
    ]);
    setSelectedItemId("");
  };

  const handleSubmit = () => {
    const data = {
      items: items.map((item) => ({
        productId: item.productId?._id,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount: items.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
      ),
    };
    dispatch(UpdateManualPurchase({ userId: userData?._id, userData: data }));
    // console.log(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl p-6 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-bold">Purchase Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Toggle Heading */}
        <div
          onClick={toggleDetails}
          className="cursor-pointer text-md font-semibold mb-4 px-2 py-1 capitalize text-white"
          style={{ background: "linear-gradient(261deg, #032e43, #04739a)" }}
        >
          UserDetails Info
        </div>

        {showDetails && (
          <div className="grid grid-cols-2 gap-4 text-sm mb-6">
            {[
              { label: "Name", value: userData?.userId?.name },
              { label: "Mobile", value: userData?.userId?.mobile },
              {
                label: "Date",
                value: new Date(userData.createdAt).toLocaleDateString("en-GB"),
              },
              { label: "Type", value: userData?.userId?.type },
              { label: "Payment Type", value: userData?.paymentType || "N/A" },
              { label: "Total Amount", value: userData?.totalAmount || "0" },
            ].map((field) => (
              <div key={field.label}>
                <label className="block text-gray-600 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={field.value}
                  readOnly
                  className="w-full bg-gray-100 border border-gray-300 rounded-md px-3 py-2"
                />
              </div>
            ))}
          </div>
        )}

        {/* Item List Header with Dropdown */}
        <div className="flex justify-between items-center mb-2">
          <h4
            className="text-md font-semibold px-5 py-2 capitalize text-white"
            style={{ background: "linear-gradient(261deg, #032e43, #04739a)" }}
          >
            Item List
          </h4>

          <div className="flex gap-2 items-center">
            <select
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              className="border border-gray-300 rounded px-2 py-1 text-sm"
            >
              <option value="">Select Item</option>
              {ItemsList.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleAddItem}
              className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded"
              disabled={!selectedItemId}
            >
              Add
            </button>
          </div>
        </div>

        {/* Scrollable Items Table */}
        <div className="overflow-y-auto max-h-64 border rounded mb-4">
          <table className="w-full border text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 text-left">Name</th>
                <th className="border px-2 py-1 text-left">Quantity</th>
                <th className="border px-2 py-1 text-left">Price</th>
                <th className="border px-2 py-1 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} className="border-t">
                  <td className="border px-2 py-1">{item?.productId?.name}</td>
                  <td className="border px-2 py-1">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          min={item?.productId?.type === "Piece" ? "1" : "0.1"}
                          step={
                            item?.productId?.type === "Piece" ? "1" : "0.10"
                          }
                          value={item.quantity}
                          onChange={(e) => {
                            const newValue = e.target.value;

                            if (item?.productId?.type === "Piece") {
                              const integerValue = parseInt(newValue, 10);
                              if (!isNaN(integerValue) && integerValue > 0) {
                                handleQuantityChange(index, integerValue);
                              } else {
                                handleQuantityChange(index, "");
                              }
                            } else {
                              handleQuantityChange(index, newValue);
                            }
                          }}
                          className={`w-full border rounded px-2 py-1 ${
                            !isValidQuantity(item.quantity)
                              ? "border-red-500"
                              : ""
                          }`}
                        />
                        <span className="text-xs text-black mt-1">
                          {item?.productId?.type || ""}
                        </span>
                      </div>
                      {!isValidQuantity(item.quantity) && (
                        <p className="text-red-500 text-xs mt-1">
                          Enter a valid quantity
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="border px-2 py-1">
                    ₹
                    {isValidQuantity(item.quantity)
                      ? (item.quantity * item.price).toFixed(2)
                      : "0.00"}
                  </td>
                  <td className="border px-2 py-1">
                    <button
                      onClick={() => handleRemoveClick(index)}
                      className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-4 text-gray-500">
                    No items available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPurchasehistory;
