import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { Updatetransaction } from "../../../Store/transactionHistory/transactionHistorySlice";

const EditTrans = ({ isOpen, onClose, userData }) => {
  // console.log("Data", userData);
  const dispatch = useDispatch();

  if (!isOpen || !userData) return null;

  const initialValues = {
    amount: userData.amount || "",
  };

  const validationSchema = Yup.object({
    amount: Yup.number()
      .required("Amount is required")
      .typeError("Amount must be a number"),
  });

  const handleEditUser = (values) => {
    const updatedData = { amount: values.amount };
    dispatch(
      Updatetransaction({ userId: userData._id, userData: updatedData })
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl font-bold">Edit User</h2>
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
          {() => (
            <Form className="space-y-4">
              {/* Read-only Fields in Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "User ID", value: userData?.userId?._id },
                  { label: "Name", value: userData?.userId?.name },
                  { label: "Mobile", value: userData?.userId?.mobile },
                  { label: "Type", value: userData?.userId?.type },
                  { label: "Remarks", value: userData.remarks },
                  { label: "Payment ID", value: userData._id },
                  {
                    label: "Date",
                    value: new Date(userData.createdAt).toLocaleDateString(
                      "en-GB"
                    ),
                  },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-gray-600 text-sm mb-1">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={field.value}
                      readOnly
                      className="w-full bg-gray-100 border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                ))}
              </div>

              {/* Editable Amount Field */}
              <div>
                <label
                  htmlFor="amount"
                  className="block text-gray-600 text-sm mb-1"
                >
                  Amount
                </label>
                <Field
                  type="text"
                  name="amount"
                  id="amount"
                  className="w-full border px-3 py-2 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <ErrorMessage
                  name="amount"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md font-semibold"
              >
                Update Amount
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditTrans;
