import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { createProduct } from "../../../Store/product/productSlice";

const AddProduct = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();

  const handleAddProduct = (values, { resetForm }) => {
    // Create FormData object for API call
    const formData = new FormData();
    formData.append("name", values.productName);
    formData.append("type", values.weightVolume);
    formData.append("price", values.price);
    formData.append("image", values.image);
    dispatch(createProduct(formData));
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-[1000]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Add Product
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FaTimes className="text-lg md:text-xl" />
          </button>
        </div>

        <Formik
          initialValues={{
            productName: "",
            weightVolume: "",
            price: "",
            image: null,
          }}
          validationSchema={Yup.object({
            productName: Yup.string().required("Product Name is required"),
            weightVolume: Yup.string().required(
              "Weight/Volume/Piece is required"
            ),
            price: Yup.number()
              .typeError("Price must be a number")
              .required("Price is required"),
            image: Yup.mixed().required("Image is required"), // Validate the image field
          })}
          onSubmit={handleAddProduct}
        >
          {({ errors, touched, setFieldValue }) => (
            <Form className="space-y-4 md:space-y-6">
              {/* Product Name */}
              <div className="relative">
                <Field
                  type="text"
                  name="productName"
                  id="productName"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                    errors.productName && touched.productName
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="productName"
                  className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Product Name
                </label>
                <ErrorMessage
                  name="productName"
                  component="div"
                  className="text-red-500 text-xs md:text-sm mt-1"
                />
              </div>

              {/* Weight/Volume */}
              <div className="relative">
                <Field
                  as="select"
                  name="weightVolume"
                  className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                    errors.weightVolume && touched.weightVolume
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                >
                  <option value="" label="Select Unit" />
                  <option value="Kg" label="Kg" />
                  <option value="Liter" label="Liter" />
                  <option value="Piece" label="Piece" />
                </Field>
                <label
                  htmlFor="weightVolume"
                  className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Weight/Volume/Piece
                </label>
                <ErrorMessage
                  name="weightVolume"
                  component="div"
                  className="text-red-500 text-xs md:text-sm mt-1"
                />
              </div>

              {/* Price */}
              <div className="relative">
                <Field
                  type="number"
                  name="price"
                  id="price"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                    errors.price && touched.price
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="price"
                  className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Price
                </label>
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-500 text-xs md:text-sm mt-1"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Product Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    setFieldValue("image", event.currentTarget.files[0])
                  } // Capture file
                  className="w-full border rounded p-2 bg-gray-100 text-sm"
                />
                <ErrorMessage
                  name="image"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold p-2 md:p-3 rounded-lg shadow-md transition duration-300 text-sm md:text-base"
              >
                Add Product
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddProduct;
