import React, { useMemo, useState } from "react";
import { TextField, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import ProductCard from "../Cards/Productcard/Item";
import { addProduct } from "../../Store/purchase/purchaseSlice";

function PurchaseProductslist() {
  const dispatch = useDispatch();
  const { productList } = useSelector((state) => state.purchase);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  React.useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const filteredProducts = useMemo(() => {
    return (productList || []).filter((product) =>
      product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, productList]);

  return (
    <div className=" mt-2 min-w-0">
      <h1
        className="text-xl p-2 text-white font-bold border-b-4 pb-2"
        style={{
          backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
        }}
      >
        Product List
      </h1>

      {/* Search and Add Button */}
      <div className="flex justify-between items-center gap-2 mt-2 flex-wrap">
        <Box className="flex-1" sx={{ maxWidth: 300 }}>
          <TextField
            label="Search"
            variant="outlined"
            size="small"
            value={search}
            onChange={handleSearchChange}
            sx={{
              width: "100%",
              "& .MuiInputBase-root": {
                height: "32px",
                fontSize: "0.875rem",
              },
              "& .MuiInputLabel-root": {
                fontSize: "0.875rem",
                top: "-5px",
              },
              "& .MuiOutlinedInput-input": {
                padding: "6px 10px",
              },
            }}
          />
        </Box>
      </div>

      {/* Product Grid */}
      <div className="w-full mt-3">
        <div className="">
          <div className="flex flex-wrap justify-start">
            {filteredProducts.map((product, index) => (
              <div
                key={index + 1}
                onClick={() => dispatch(addProduct(product))}
                className="w-[50%] sm:w-1/2 md:w-1/4 lg:w-[20%]  mb-4"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PurchaseProductslist;
