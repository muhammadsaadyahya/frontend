import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, reset } from "../../store/slices/authSlice";
import { Mail, Lock, AlertCircle } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isSuccess && user) {
      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else if (user.role === "lawyer") {
        navigate("/lawyer/dashboard");
      } else {
        navigate("/client/dashboard");
      }
    }

    dispatch(reset());
  }, [user, isSuccess, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
      className="d-flex align-items-center justify-content-center p-3"
    >
      <div className="w-100" style={{ maxWidth: "450px" }}>
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="h2 fw-bold text-white mb-2">Welcome Back</h2>
          <p className="text-white-50">Sign in to access your legal workspace</p>
        </div>

        {/* Form Container */}
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            {isError && (
              <div className="alert alert-danger alert-dismissible fade show d-flex align-items-start" role="alert">
                <AlertCircle className="me-3 flex-shrink-0" size={20} style={{ marginTop: "4px" }} />
                <div>
                  <strong>Error!</strong> {message}
                </div>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="alert"
                  aria-label="Close"
                ></button>
              </div>
            )}

            <form onSubmit={onSubmit}>
              {/* Email Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Mail size={18} className="text-primary" />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={onChange}
                    required
                    className="form-control border-0 bg-light"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-4">
                <label className="form-label fw-semibold text-dark">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Lock size={18} className="text-primary" />
                  </span>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={onChange}
                    required
                    className="form-control border-0 bg-light"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" />
                  <label className="form-check-label" htmlFor="rememberMe">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="text-decoration-none text-primary small fw-semibold">
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary w-100 fw-semibold py-2 mb-3"
                style={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  border: "none",
                }}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Signup Link */}
            <p className="text-center text-muted mb-0">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary fw-semibold text-decoration-none">
                Sign up here
              </Link>
            </p>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-4">
          <Link to="/" className="text-white-50 text-decoration-none small">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
