import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { loginUser } from "../../Store/Auth/authSlice";
import Loader from "../../Component/Loader/Loader";
import { useNavigate } from "react-router-dom";
function Login() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const togglePassword = () => setShowPassword(!showPassword);

  const initialValues = {
    mobile: "",
    password: "",
  };

  const validationSchema = Yup.object({
    mobile: Yup.string().required("Username / User ID is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = (values, { resetForm }) => {
    dispatch(loginUser(values))
      .unwrap()
      .then(() => {
        resetForm();
        navigate("/dashboard");
      })
      .catch(() => {});
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 relative">
      {loading && <Loader />}
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-6">
          Sign In
        </h2>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="space-y-5">
              {/* Username / UserID */}
              <div className="relative">
                <Field
                  type="text"
                  name="mobile"
                  id="mobile"
                  placeholder=" "
                  className={`peer w-full rounded-md border p-3 pt-5 text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.mobile && touched.mobile
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="mobile"
                  className="absolute left-3 top-1.5 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-500 bg-gray-100 px-1"
                >
                  Username / User ID
                </label>
                <ErrorMessage
                  name="mobile"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  id="password"
                  placeholder=" "
                  className={`peer w-full rounded-md border p-3 pt-5 text-sm pr-10 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                    errors.password && touched.password
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />
                <label
                  htmlFor="password"
                  className="absolute left-3 top-1.5 text-xs text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-blue-500 bg-gray-100 px-1"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
                >
                  {showPassword ? (
                    <FaEyeSlash size={16} />
                  ) : (
                    <FaEye size={16} />
                  )}
                </button>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium p-3 rounded-md hover:from-blue-600 hover:to-purple-700 transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>

              {/* Error Message */}
              {error && (
                <div className="text-red-500 text-sm text-center mt-2">
                  {error}
                </div>
              )}
            </Form>
          )}
        </Formik>

        <div className="text-center mt-4 text-xs text-gray-500">
          <a href="#" className="text-blue-500 hover:underline">
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
