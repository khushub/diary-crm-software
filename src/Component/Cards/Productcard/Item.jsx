import React from "react";
import { Edit, Delete } from "@mui/icons-material";
import { BaseUrl } from "../../../services/http";
import { useDispatch } from "react-redux";
import { removeProduct } from "../../../Store/product/productSlice";
function Item({ product, onEdit }) {
  const dispatch = useDispatch();
  return (
    <div className="border rounded-lg p-1 w-full flex flex-col h-full transform transition-transform duration-300 hover:scale-105 shadow-lg">
      <img
        src={`${BaseUrl}/${product.image}`}
        alt={product.name}
        className="h-40 w-full  rounded-md mb-3"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <span className="font-semibold text-[10px] sm:text-xs whitespace-nowrap flex-shrink">
          {product.name}
        </span>
        <p className="text-[10px] sm:text-xs text-black whitespace-nowrap flex-shrink text-center">
          1{product.type}
        </p>
        <p className="text-blue-600 font-bold text-[10px] sm:text-xs whitespace-nowrap flex-shrink text-right">
          {product.price.toFixed(2)}
        </p>
      </div>
      {onEdit && (
        <div className="mt-auto flex justify-between gap-2">
          {onEdit && (
            <button
              onClick={onEdit}
              className="text-blue-500 p-2 sm:p-1 rounded hover:text-blue-700"
            >
              <Edit fontSize="small" />
            </button>
          )}

          <button
            onClick={() => dispatch(removeProduct(product._id))}
            className="text-red-500 p-2 sm:p-1 rounded hover:text-red-700"
          >
            <Delete fontSize="small" />
          </button>
        </div>
      )}
    </div>
  );
}

export default Item;
