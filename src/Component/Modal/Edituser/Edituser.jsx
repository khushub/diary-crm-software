import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { updateUser } from "../../../Store/User/userSlice";

const Edituser = ({ isOpen, onClose, userData }) => {
  const dispatch = useDispatch();
  const [showBalanceField, setShowBalanceField] = useState(
    userData?.type === "Postpaid"
  );

  if (!isOpen) return null;

  const initialValues = {
    username: userData?.name || "",
    number: userData?.mobile || "",
    address: userData?.address || "",
    maxLimit: userData?.maxLimit || "",
    limitType: userData?.type || "Prepaid",
    id: userData?._id || "",
  };

  const validationSchema = Yup.object({
    username: Yup.string().required("User Name is required"),
    number: Yup.string()
      .matches(/^[0-9]{10}$/, "Invalid phone number")
      .required("Phone number is required"),
    address: Yup.string(),
    limitType: Yup.string().required("Limit Type is required"),
    maxLimit: Yup.string().when("limitType", {
      is: (val) => val === "Postpaid",
      then: (schema) =>
        schema
          .required("maxLimit is required")
          .matches(/^\d+(\.\d{1,2})?$/, "maxLimit must be a valid number"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const handleEditUser = (values) => {
    // console.log("Submitted Values:", values);
    const Data = {
      mobile: values.number,
      name: values.username,
      address: values.address,
      type: values.limitType,
      ...(values.limitType === "Postpaid" && { maxLimit: values.maxLimit }),
    };
    const userId = values.id;
    dispatch(updateUser({ userId, userData: Data }));
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Edit User
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleEditUser}
          enableReinitialize
        >
          {({ errors, touched, values, setFieldValue }) => {
            useEffect(() => {
              setShowBalanceField(values.limitType === "Postpaid");
            }, [values.limitType]);

            return (
              <Form className="space-y-6">
                {/* User Name Field */}
                <div className="relative">
                  <Field
                    type="text"
                    name="username"
                    id="username"
                    placeholder=" "
                    className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                      errors.username && touched.username
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <label
                    htmlFor="username"
                    className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    User Name
                  </label>
                  <ErrorMessage
                    name="username"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Phone Number Field */}
                <div className="relative">
                  <Field
                    type="text"
                    name="number"
                    id="number"
                    placeholder=" "
                    className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                      errors.number && touched.number
                        ? "border-red-500"
                        : "border-gray-300"
                    }`}
                  />
                  <label
                    htmlFor="number"
                    className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    Phone Number
                  </label>
                  <ErrorMessage
                    name="number"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Address Field */}
                <div className="relative">
                  <Field
                    type="text"
                    name="address"
                    id="address"
                    placeholder=" "
                    className="peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 border-gray-300"
                  />
                  <label
                    htmlFor="address"
                    className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    Address
                  </label>
                </div>

                {/* Balance Field (only if Postpaid) */}
                {showBalanceField && (
                  <div className="relative">
                    <Field
                      type="text"
                      name="maxLimit"
                      id="maxLimit"
                      placeholder=" "
                      className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                        errors.maxLimit && touched.maxLimit
                          ? "border-red-500"
                          : "border-gray-300"
                      }`}
                    />
                    <label
                      htmlFor="maxLimit"
                      className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all
                      peer-placeholder-shown:top-2 peer-placeholder-shown:left-3
                      peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                      peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                    >
                      maxLimit
                    </label>
                    <ErrorMessage
                      name="maxLimit"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>
                )}

                {/* Limit Type Field */}
                <div className="relative">
                  <Field
                    as="select"
                    name="limitType"
                    id="limitType"
                    className="peer w-full rounded-lg border p-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 border-gray-300"
                  >
                    <option value="Prepaid">Prepaid</option>
                    <option value="Postpaid">Postpaid</option>
                  </Field>
                  <label
                    htmlFor="limitType"
                    className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                  >
                    Limit Type
                  </label>
                  <ErrorMessage
                    name="limitType"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-3 rounded-lg shadow-md transition duration-300"
                >
                  Update User
                </button>
              </Form>
            );
          }}
        </Formik>
      </div>
    </div>
  );
};

export default Edituser;
