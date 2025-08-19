import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  setAddProductModalOpen,
  setEditProductModalOpen,
  setSelectedProduct,
  setSearchTerm,
} from "../../Store/product/productSlice";
import { FaPlus } from "react-icons/fa";
import { TextField, Box } from "@mui/material";
import Loader from "../../Component/Loader/Loader";
import Breadcrumb from "../../Component/Breadcrumb/Breadcrumb";
import ProductCard from "../../Component/Cards/Productcard/Item";
import AddProduct from "../../Component/Modal/Addproducts/AddProduct";
import EditProduct from "../../Component/Modal/Editproducts/EditProduct";
function Productlist() {
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const dispatch = useDispatch();
  const { items, SearchTerm, selectedProduct, loading } = useSelector(
    (state) => state.product
  );
  const isEditModalOpen = useSelector(
    (state) => state.product.editProductModalOpen
  );
  const isAddModalOpen = useSelector(
    (state) => state.product.addProductModalOpen
  );

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const filteredProducts = useMemo(() => {
    return (items || []).filter((product) => {
      if (debouncedSearch.trim() === "") {
        return true;
      }
      return product.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    });
  }, [debouncedSearch, items]);

  const handleEdit = (product) => {
    dispatch(setSelectedProduct(product));
    dispatch(setEditProductModalOpen(true));
  };

  // const handleDelete = (id) => {
  //   dispatch(removeProduct(id));
  // };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setDebouncedSearch(SearchTerm);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [SearchTerm]);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-4 min-w-0">
      <div>
        <Breadcrumb />
      </div>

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
            value={SearchTerm}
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

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(setAddProductModalOpen(true))}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
          >
            <FaPlus />
            Add
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="w-full mt-3 pt-3">
        {filteredProducts.length === 0 ? (
          <div className="text-center text-gray-500 w-full py-10">
            No products found.
          </div>
        ) : (
          <div className="flex flex-wrap justify-start">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="w-[50%] sm:w-1/2 md:w-1/4 lg:w-[20%] mb-4"
              >
                <ProductCard
                  product={product}
                  onEdit={() => handleEdit(product)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      {isAddModalOpen && (
        <AddProduct
          isOpen={isAddModalOpen}
          onClose={() => dispatch(setAddProductModalOpen(false))}
        />
      )}
      {isEditModalOpen && (
        <EditProduct
          isOpen={isEditModalOpen}
          onClose={() => dispatch(setEditProductModalOpen(false))}
          productData={selectedProduct}
        />
      )}
    </div>
  );
}

export default Productlist;
