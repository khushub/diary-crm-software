import React, { useState, useEffect } from "react";
import { IconButton, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { BaseUrl } from "../../../services/http";
import { toast } from "react-toastify";
import {
  removeProduct,
  updateQuantity,
} from "../../../Store/purchase/purchaseSlice";

const PurchaseCard = ({ index }) => {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.purchase.selectedProducts[index]);

  const [inputValue, setInputValue] = useState(data?.quantity || 1);

  useEffect(() => {
    if (data?.quantity !== inputValue) {
      setInputValue(data.quantity);
    }
  }, [data]);

  if (!data) return null;

  const handleInputChange = (type, e) => {
    const value = e.target.value;
    if (type === "Piece") {
      if (!Number.isInteger(Number(value))) {
        toast.error("Only  (1, 2, 3...) are allowed for quantity type 'Piece'");
        return;
      }
    }

    setInputValue(value);
  };

  const handleInputBlur = () => {
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed) && parsed >= 0.1) {
      dispatch(updateQuantity({ index, quantity: parsed }));
    } else {
      setInputValue(data.quantity);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center border rounded-lg p-1 gap-1 text-[12px] sm:text-xs w-full">
        <div className="w-7 h-7 flex-shrink-0">
          <img
            src={`${BaseUrl}/${data.image}`}
            alt={data.name}
            className="w-full h-full rounded object-cover"
          />
        </div>

        <div className="flex-[1] min-w-0 truncate text-blue-600 font-medium">
          {data.name}
        </div>

        <div className="flex-[0.5] text-gray-700 text-center">
          ₹{data.price}/{data.type}
        </div>

        <div className="flex-[0.5] min-w-0">
          <TextField
            type="number"
            size="small"
            label={`Qty (${data.type})`}
            value={inputValue}
            onChange={(e) => handleInputChange(data.type, e)}
            onBlur={handleInputBlur}
            inputProps={{
              step: data.type === "Piece" ? 1 : 0.25,
              min: data.type === "Piece" ? 1 : 0.1,
            }}
            fullWidth
            InputProps={{ sx: { fontSize: "10px !important" } }}
            InputLabelProps={{ sx: { fontSize: "9px" } }}
            sx={{
              "& .MuiOutlinedInput-root": { padding: "2px !important" },
              "& .MuiInputBase-input": { padding: "2px !important" },
            }}
          />
        </div>

        <div className="flex-shrink-0">
          <IconButton
            size="small"
            sx={{ padding: "2px" }}
            onClick={() => dispatch(removeProduct(index))}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>

        <div className="flex-[0.5] text-green-600 font-semibold text-right">
          ₹{data.total.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default PurchaseCard;
