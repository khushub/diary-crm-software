import React, { useEffect, useState } from "react";
import { FaTimes, FaEdit, FaCheck } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  clearProducts,
  ManualPurchase,
  setBalance,
  setcustomer,
  setPrint,
} from "../../../Store/purchase/purchaseSlice";
import { jsPDF } from "jspdf";
import { toast } from "react-toastify";

const PurchaseProductModal = ({ isOpen, onClose }) => {
  const [Cashuser, setCashuser] = useState("");
  useEffect(() => {
    if (isOpen) dispatch(setBalance(0));
  }, []);
  const dispatch = useDispatch();
  const { selectedProducts, customer, totalAmount, Print, Balance, Action } =
    useSelector((state) => state.purchase);

  const [editIndex, setEditIndex] = useState(null);
  const [quantities, setQuantities] = useState(
    selectedProducts.reduce((acc, curr) => {
      acc[curr._id] = curr.quantity;
      return acc;
    }, {})
  );

  if (!isOpen) return null;

  const handleBuy = () => {
    const items = selectedProducts.map((product) => ({
      productId: product._id,
      quantity: parseFloat(quantities[product._id]) || 0,
      price: product.price,
    }));

    if (!customer) {
      if (!Cashuser || Cashuser.length < 3 || /\d/.test(Cashuser)) {
        toast.error("Please enter a valid name (at least 3 characters).");
        return;
      }
      const payload = {
        paymentType: "cash",
        userId: null,
        cashUser: Cashuser,
        items,
        totalAmount: items.reduce(
          (acc, item) => acc + item.quantity * item.price,
          0
        ),
      };
      dispatch(ManualPurchase(payload));
      // handlePdf();
      return;
    }

    const payload = {
      paymentType: "wallet ",
      userId: customer._id,
      items,
      totalAmount: items.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0
      ),
    };

    dispatch(ManualPurchase(payload));
  };
  const handleQuantityChange = (item, value) => {
    const numericValue = parseFloat(value);
    if (item?.type === "Piece") {
      if (value.includes(".") || numericValue % 1 !== 0) {
        toast.error(
          "Only whole numbers (1, 2, 3...) are allowed for quantity type 'Piece'"
        );
        return;
      }
    }
    setQuantities((prev) => ({ ...prev, [item._id]: value }));

    if (!isNaN(numericValue) && numericValue >= 0.5) {
      setQuantities((prev) => ({ ...prev, [item._id]: numericValue }));
    }
  };

  const handlePdf = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "in",
      format: [3, 3],
    });

    const margin = 0.2;
    const leftX = margin;
    const rightX = 3 - margin;
    const lineSpacing = 0.15;
    let currentY = margin + 0.1;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const centerX = (leftX + rightX) / 2;
    doc.text("TOKEN", centerX, currentY, { align: "center" });
    currentY += lineSpacing / 2;

    doc.setLineWidth(0.01);
    doc.setLineDash([0.05, 0.05]);
    doc.line(leftX, currentY, rightX, currentY);
    currentY += lineSpacing;

    const billNo = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    const dateString = `${now.getDate()}/${
      now.getMonth() + 1
    }/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`;

    doc.setFontSize(7);
    doc.text(`Bill No: ${billNo}`, leftX, currentY);
    currentY += lineSpacing;
    doc.text(`Date: ${dateString}`, leftX, currentY);
    currentY += lineSpacing;

    doc.line(leftX, currentY, rightX, currentY);
    currentY += lineSpacing;

    doc.setFontSize(7);
    doc.text("Item", leftX, currentY);
    doc.text("Qty", leftX + 1.0, currentY);
    doc.text("Rate", leftX + 1.6, currentY);
    doc.text("Amount", leftX + 2.2, currentY);
    currentY += lineSpacing / 2;

    doc.line(leftX, currentY, rightX, currentY);
    currentY += lineSpacing;

    selectedProducts.forEach((item) => {
      doc.text(item.name, leftX, currentY);
      doc.text((quantities[item._id] || 0).toString(), leftX + 1.0, currentY);
      doc.text(`Rs ${item.price}`, leftX + 1.6, currentY);
      doc.text(
        `Rs ${(item.price * (quantities[item._id] || 0)).toFixed(2)}`,
        leftX + 2.2,
        currentY
      );
      currentY += lineSpacing;
    });

    doc.line(leftX, currentY, rightX, currentY);
    currentY += lineSpacing;

    doc.setFontSize(8);
    doc.text(`Total: Rs ${totalAmount}`, leftX, currentY);
    currentY += lineSpacing * 2;

    if (customer) {
      doc.text(`Wallet Balance: ₹ ${Balance}`, leftX, currentY);
    }

    const pdfBlob = doc.output("blob");
    const blobUrl = URL.createObjectURL(pdfBlob);
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.src = blobUrl;

    iframe.onload = function () {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    };

    document.body.appendChild(iframe);
    dispatch(setPrint(false));
    dispatch(clearProducts());
    dispatch(setcustomer(null));
    onClose();
  };

  const Closemodal = () => {
    dispatch(clearProducts());
    dispatch(setcustomer(null));
    onClose();
    dispatch(setPrint(false));
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
        <button
          onClick={Closemodal}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
        >
          <FaTimes />
        </button>

        {/* Customer Info */}
        <div className="mb-4">
          {customer ? (
            <h2 className="text-xl font-semibold">
              {customer.name}
              {customer._id && (
                <span className="text-sm text-gray-500">
                  {" "}
                  (ID: {customer._id})
                </span>
              )}
            </h2>
          ) : (
            <input
              type="text"
              placeholder="Enter customer name"
              className="border rounded p-2 w-full"
              value={Cashuser}
              onChange={(e) => setCashuser(e.target.value)}
            />
          )}
        </div>

        {/* Product List */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-sm text-left border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border-b">Item Name</th>
                <th className="px-4 py-2 border-b">Quantity</th>
                <th className="px-4 py-2 border-b">Price</th>
                <th className="px-4 py-2 border-b">Action</th>
              </tr>
            </thead>
            <tbody>
              {selectedProducts.map((item) => (
                <tr key={item._id} className="border-b">
                  <td className="px-4 py-2">{item.name}</td>
                  <td className="px-4 py-2">
                    {editIndex === item._id ? (
                      <input
                        type="number"
                        step={item.type === "Piece" ? 1 : 0.25}
                        min={item.type === "Piece" ? 1 : 0.25}
                        value={quantities[item._id]}
                        onChange={(e) =>
                          handleQuantityChange(item, e.target.value)
                        }
                        className="border rounded px-2 py-1 w-20"
                      />
                    ) : (
                      quantities[item._id]
                    )}
                    {item.type}
                  </td>
                  <td className="px-4 py-2">
                    ₹{(item.price * (quantities[item._id] || 0)).toFixed(2)}
                  </td>
                  <td className="px-4 py-2">
                    {editIndex === item._id ? (
                      <button
                        onClick={() => {
                          if (
                            parseFloat(quantities[item._id]) >= 0.25 &&
                            quantities[item._id] !== ""
                          ) {
                            setEditIndex(null);
                          }
                        }}
                        className="text-green-600 hover:text-green-800"
                      >
                        <FaCheck />
                      </button>
                    ) : (
                      Action && (
                        <button
                          onClick={() => setEditIndex(item._id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FaEdit />
                        </button>
                      )
                    )}
                  </td>
                  {editIndex === item._id &&
                    (parseFloat(quantities[item._id]) < 0.25 ||
                      !quantities[item._id]) && (
                      <p className="text-red-500 text-xs">
                        {quantities[item._id]
                          ? "Min quantity is 0.25"
                          : "Quantity is required"}
                      </p>
                    )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary */}
        <div className="mt-4">
          <p className="text-lg font-semibold">
            Total Amount:{" "}
            <span className="text-green-600">
              ₹
              {selectedProducts
                .reduce(
                  (acc, item) =>
                    acc + item.price * (parseFloat(quantities[item._id]) || 0),
                  0
                )
                .toFixed(2)}
            </span>
          </p>
          {customer?.balance !== undefined && (
            <p className="text-md text-gray-700">
              Wallet Balance:{" "}
              <span className="text-blue-600">₹{customer.balance}</span>
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-6 flex justify-between">
          {!Print && (
            <button
              onClick={handleBuy}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md shadow-sm transition duration-200"
            >
              Buy Products
            </button>
          )}
          {Print && (
            <button
              onClick={handlePdf}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md shadow-sm transition duration-200"
            >
              Print
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PurchaseProductModal;
