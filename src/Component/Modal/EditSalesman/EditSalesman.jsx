import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaTimes } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { updateSalesman } from "../../../Store/salesman/salesmanSlice";

const EditSalesman = ({ isOpen, onClose, salesmanData }) => {
  const dispatch = useDispatch();

  const handleEditSalesman = (values) => {
    const updatedData = {
      name: values.name,
      mobile: values.mobile,
    };
    const salesmanId = values.id;
    // console.log("Id", salesmanId, "updatedData", updatedData);
    dispatch(updateSalesman({ userId: salesmanId, userData: updatedData }));

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 md:p-8 relative">
        <div className="flex justify-between items-center border-b pb-3 mb-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-gray-800">
            Edit Salesman
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <Formik
          initialValues={{
            name: salesmanData?.name || "",
            mobile: salesmanData?.mobile || "",
            id: salesmanData?._id || "",
          }}
          validationSchema={Yup.object({
            name: Yup.string().required("Name is required"),
            mobile: Yup.string()
              .matches(/^[0-9]{10}$/, "Mobile must be 10 digits")
              .required("Mobile number is required"),
          })}
          onSubmit={handleEditSalesman}
          enableReinitialize
        >
          {({ errors, touched }) => (
            <Form className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <Field
                  type="text"
                  name="name"
                  id="name"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.name && touched.name
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="name"
                  className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all 
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3 
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Name
                </label>
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Mobile Number Field */}
              <div className="relative">
                <Field
                  type="text"
                  name="mobile"
                  id="mobile"
                  placeholder=" "
                  className={`peer w-full rounded-lg border px-4 py-3 bg-gray-100 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500 ${
                    errors.mobile && touched.mobile
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="mobile"
                  className="absolute left-3 -top-2 bg-gray-100 px-1 text-sm text-gray-500 transition-all 
                    peer-placeholder-shown:top-2 peer-placeholder-shown:left-3 
                    peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
                    peer-focus:-top-2 peer-focus:left-3 peer-focus:text-sm peer-focus:text-blue-500"
                >
                  Mobile Number
                </label>
                <ErrorMessage
                  name="mobile"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold p-3 rounded-lg shadow-md transition duration-300"
              >
                Update Salesman
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default EditSalesman;
