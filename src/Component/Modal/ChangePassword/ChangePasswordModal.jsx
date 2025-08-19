import React, { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  changePassword,
} from "../../../Store/Changepassword/changepassword.slice";

const ChangePasswordModal = ({ isOpen, onClose, id }) => {
  const dispatch = useDispatch();
  const handleChangePassword = (values, { resetForm }) => {
    const data = {
      password: values.newPassword,
    };
    dispatch(changePassword({ userId: id, data }));
    resetForm();
    const timeout = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timeout);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4 z-[1000]">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Change Password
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
            newPassword: "",
            confirmPassword: "",
          }}
          validationSchema={Yup.object({
            newPassword: Yup.string()
              .required("New password is required")
              .min(6, "Password must be at least 6 characters"),
            confirmPassword: Yup.string()
              .required("Please confirm your new password")
              .oneOf([Yup.ref("newPassword")], "Passwords must match"),
          })}
          onSubmit={handleChangePassword}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5 text-sm sm:text-base">
              {[
                { name: "newPassword", label: "New Password" },
                { name: "confirmPassword", label: "Confirm Password" },
              ].map(({ name, label }) => (
                <div className="relative" key={name}>
                  <Field
                    type="password"
                    name={name}
                    id={name}
                    placeholder=" "
                    className={`peer w-full rounded-lg border px-3 py-2 md:px-4 md:py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm md:text-base ${
                      errors[name] && touched[name]
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <label
                    htmlFor={name}
                    className="absolute left-3 -top-2 bg-gray-100 px-1 text-[10px] sm:text-xs md:text-sm text-gray-500 transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-xs peer-placeholder-shown:text-gray-400 peer-focus:-top-2 peer-focus:text-[10px] sm:peer-focus:text-xs md:peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    {label}
                  </label>
                  <ErrorMessage
                    name={name}
                    component="div"
                    className="text-red-500 text-[10px] sm:text-xs mt-1"
                  />
                </div>
              ))}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-2 sm:py-3 rounded-lg shadow-md transition duration-300 text-sm sm:text-base"
              >
                Change Password
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ChangePasswordModal;
