import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes, FaEye, FaEyeSlash } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addSalesman } from "../../../Store/salesman/salesmanSlice";

const AddSalesmanModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleAddSalesman = (values, { resetForm }) => {
    const Data = {
      mobile: values.mobile,
      password: values.password,
      name: values.name,
    };

    dispatch(addSalesman(Data))
      .unwrap()
      .then(() => {
        resetForm();
        onClose();
      })
      .catch((error) => {
        console.error("Error while adding salesman:", error);
      });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-[1000]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Add Salesman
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
            name: "",
            mobile: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={Yup.object({
            name: Yup.string().required("Name is required"),
            mobile: Yup.string()
              .matches(/^[0-9]{10}$/, "Invalid mobile number")
              .required("Mobile number is required"),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
            confirmPassword: Yup.string()
              .oneOf([Yup.ref("password"), null], "Passwords must match")
              .required("Confirm Password is required"),
          })}
          onSubmit={handleAddSalesman}
        >
          {({ errors, touched }) => (
            <Form className="space-y-4 md:space-y-6">
              {/* Name Field */}
              <div className="relative">
                <Field
                  type="text"
                  name="name"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.name && touched.name
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="name"
                  className="absolute left-4 -top-2 bg-gray-100 px-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Name
                </label>
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Mobile Field */}
              <div className="relative">
                <Field
                  type="text"
                  name="mobile"
                  placeholder=" "
                  inputMode="numeric"
                  pattern="[0-9]*"
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.mobile && touched.mobile
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="mobile"
                  className="absolute left-4 -top-2 bg-gray-100 px-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Mobile Number
                </label>
                <ErrorMessage
                  name="mobile"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Password Field */}
              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.password && touched.password
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="password"
                  className="absolute left-4 -top-2 bg-gray-100 px-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Password
                </label>
                <span
                  className="absolute right-4 top-3 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Confirm Password Field */}
              <div className="relative">
                <Field
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.confirmPassword && touched.confirmPassword
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="confirmPassword"
                  className="absolute left-4 -top-2 bg-gray-100 px-1 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Confirm Password
                </label>
                <span
                  className="absolute right-4 top-3 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
                <ErrorMessage
                  name="confirmPassword"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-3 rounded-lg shadow-md transition duration-300"
              >
                Submit
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddSalesmanModal;
