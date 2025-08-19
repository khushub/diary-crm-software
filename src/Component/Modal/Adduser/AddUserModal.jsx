import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes, FaEye, FaEyeSlash } from "react-icons/fa";
import { addUser } from "../../../Store/User/userSlice";
import { useDispatch } from "react-redux";

const AddUserModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  const handleAddUser = (values, { resetForm }) => {
    // console.log("values", values);
    const Data = {
      mobile: values.mobile,
      password: values.password,
      name: values.name,
      address: values.address,
      type: values.type,
      limit: values.type === "Postpaid" ? values.limit : 0,
      maxLimit: values.type === "Postpaid" ? values.limit : 0,
    };
    dispatch(addUser(Data));
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-[1000]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Add User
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
            address: "",
            type: "",
            limit: "",
            password: "",
          }}
          validationSchema={Yup.object({
            name: Yup.string().required("Name is required"),
            mobile: Yup.string()
              .matches(/^[0-9]{10}$/, "Invalid mobile number")
              .required("Mobile number is required"),
            type: Yup.string().required("Type is required"),
            limit: Yup.string().when("type", {
              is: "Postpaid",
              then: (schema) => schema.required("Limit is required"),
            }),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
          })}
          onSubmit={handleAddUser}
        >
          {({ errors, touched, values }) => (
            <Form className="space-y-4 md:space-y-6">
              {/* Existing Input Fields */}
              {[
                { name: "name", label: "Name", type: "text" },
                { name: "mobile", label: "Mobile Number", type: "number" },
                { name: "address", label: "Address (Optional)", type: "text" },
              ].map(({ name, label, type }) => (
                <div className="relative" key={name}>
                  <Field
                    type={type}
                    name={name}
                    id={name}
                    placeholder=" "
                    inputMode={type === "number" ? "numeric" : undefined}
                    pattern={type === "number" ? "[0-9]*" : undefined}
                    className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                      errors[name] && touched[name]
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <label
                    htmlFor={name}
                    className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    {label}
                  </label>
                  <ErrorMessage
                    name={name}
                    component="div"
                    className="text-red-500 text-xs md:text-sm mt-1"
                  />
                </div>
              ))}

              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                    errors.password && touched.password
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="password"
                  className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Password
                </label>
                <span
                  className="absolute right-3 top-3 cursor-pointer text-gray-500 hover:text-gray-700"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs md:text-sm mt-1"
                />
              </div>

              {/* Type Dropdown */}
              <div className="relative">
                <Field
                  as="select"
                  name="type"
                  className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                    errors.type && touched.type
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                >
                  <option value="" label="Select Type" />
                  <option value="Prepaid" label="Prepaid" />
                  <option value="Postpaid" label="Postpaid" />
                </Field>
                <ErrorMessage
                  name="type"
                  component="div"
                  className="text-red-500 text-xs md:text-sm mt-1"
                />
              </div>

              {/* Limit Field (only visible for Postpaid) */}
              {values.type === "Postpaid" && (
                <div className="relative">
                  <Field
                    type="number"
                    name="limit"
                    id="limit"
                    placeholder=" "
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className={`peer w-full rounded-lg border px-2 py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                      errors.limit && touched.limit
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <label
                    htmlFor="limit"
                    className="absolute left-2 sm:left-3 -top-2 bg-gray-100 px-1 text-gray-500 text-[10px] sm:text-xs md:text-sm transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:left-2 sm:peer-placeholder-shown:left-3 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:left-2 sm:peer-focus:left-3 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    Limit
                  </label>
                  <ErrorMessage
                    name="limit"
                    component="div"
                    className="text-red-500 text-xs md:text-sm mt-1"
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-2 md:p-3 rounded-lg shadow-md transition duration-300 text-sm md:text-base"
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

export default AddUserModal;
