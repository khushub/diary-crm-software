import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { BaseUrl } from "../../../services/http";
import { useDispatch } from "react-redux";
import { editProduct } from "../../../Store/product/productSlice";

const EditProduct = ({ isOpen, onClose, productData }) => {
  const dispatch = useDispatch();
  const [previewImage, setPreviewImage] = useState("");
  const [newImageFile, setNewImageFile] = useState(null);

  useEffect(() => {
    if (productData?.image) {
      setPreviewImage(productData.image);
    }
  }, [productData]);

  const handleEditProduct = (values) => {
    const formData = new FormData();
    formData.append("name", values.productName);
    formData.append("type", values.volume);
    formData.append("price", values.price);
    if (newImageFile) {
      formData.append("image", newImageFile);
    } else if (productData?.image) {
      formData.append("image", productData.image);
    }
    const id = productData?._id;

    dispatch(editProduct({ id, data: formData }));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-bold">Edit Product</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Form */}
        <Formik
          initialValues={{
            productName: productData?.name || "",
            volume: productData?.type || "",
            price: productData?.price || "",
            image: productData?.image || "",
          }}
          validationSchema={Yup.object({
            productName: Yup.string().required("Product Name is required"),
            volume: Yup.string().required("Weight/Volume/Piece is required"),
            price: Yup.number()
              .typeError("Price must be a number")
              .min(0, "Price cannot be negative")
              .required("Price is required"),
          })}
          onSubmit={(values) => handleEditProduct(values)}
          enableReinitialize
        >
          {({ setFieldValue }) => (
            <Form className="space-y-6">
              {/* Image Preview */}
              {previewImage && (
                <div className="text-center">
                  <img
                    src={
                      previewImage.startsWith("data:")
                        ? previewImage
                        : `${BaseUrl}/${previewImage}`
                    }
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-md mx-auto"
                  />
                </div>
              )}

              {/* Image Upload */}
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.currentTarget.files[0];
                    if (file) {
                      setNewImageFile(file);
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setPreviewImage(reader.result);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm bg-gray-100 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>

              {/* Product Name */}
              <div className="relative">
                <Field
                  name="productName"
                  type="text"
                  placeholder="Product Name"
                  className="w-full rounded-lg border px-4 py-4 bg-gray-100 text-sm"
                />
                <ErrorMessage
                  name="productName"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Volume */}
              <div className="relative">
                <Field
                  as="select"
                  name="volume"
                  className="w-full rounded-lg border px-4 py-4 bg-gray-100 text-sm"
                >
                  <option value="">Select</option>
                  <option value="Kg">Kg</option>
                  <option value="Liter">Liter</option>
                  <option value="Piece">Piece</option>
                </Field>
                <ErrorMessage
                  name="volume"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Price */}
              <div className="relative">
                <Field
                  name="price"
                  type="text"
                  placeholder="Price"
                  className="w-full rounded-lg border px-4 py-4 bg-gray-100 text-sm"
                />
                <ErrorMessage
                  name="price"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-3 rounded-lg shadow-md transition duration-300 text-sm"
              >
                Update Product
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditProduct;
