import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register, reset } from "../../store/slices/authSlice";
import { Mail, Lock, User, Phone, AlertCircle, CheckCircle } from "lucide-react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "client",
    gender: "",
    bio: "",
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

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const userData = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      role: formData.role,
      gender: formData.gender,
    };

    if (formData.role === "lawyer" || formData.role === "admin") {
      userData.bio = formData.bio;
    }

    dispatch(register(userData));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
      className="py-5"
    >
      <div className="container" style={{ maxWidth: "550px" }}>
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="h2 fw-bold text-white mb-2">Create Account</h2>
          <p className="text-white-50">Join LegalHub and get started today</p>
        </div>

        {/* Form Container */}
        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-5">
            {isError && (
              <div className="alert alert-danger alert-dismissible fade show d-flex align-items-start" role="alert">
                <AlertCircle className="me-3" size={20} style={{ marginTop: "4px" }} />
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
              {/* Role Selection */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Select your role</label>
                <div className="btn-group w-100" role="group">
                  {["client", "lawyer"].map((role) => (
                    <input
                      key={role}
                      type="radio"
                      className="btn-check"
                      name="role"
                      id={`role_${role}`}
                      value={role}
                      checked={formData.role === role}
                      onChange={onChange}
                    />
                  ))}
                  <label className="btn btn-outline-primary" htmlFor="role_client">
                    Client
                  </label>
                  <label className="btn btn-outline-primary" htmlFor="role_lawyer">
                    Lawyer
                  </label>
                </div>
              </div>

              {/* Full Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Full Name <span className="text-danger">*</span></label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <User size={18} className="text-primary" />
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={onChange}
                    required
                    className="form-control border-0 bg-light"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Address <span className="text-danger">*</span></label>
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

              {/* Phone */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Phone Number</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Phone size={18} className="text-primary" />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={onChange}
                    className="form-control border-0 bg-light"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={onChange}
                  className="form-select bg-light border-0"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Bio (for lawyer/admin) */}
              {(formData.role === "lawyer" || formData.role === "admin") && (
                <div className="mb-3">
                  <label className="form-label fw-semibold">Professional Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={onChange}
                    className="form-control bg-light border-0"
                    rows="3"
                    placeholder="Tell us about your experience..."
                  ></textarea>
                </div>
              )}

              {/* Password */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Password <span className="text-danger">*</span></label>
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
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Confirm Password <span className="text-danger">*</span></label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Lock size={18} className="text-primary" />
                  </span>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={onChange}
                    required
                    className="form-control border-0 bg-light"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="form-check mb-4">
                <input className="form-check-input" type="checkbox" id="terms" required />
                <label className="form-check-label" htmlFor="terms">
                  I agree to the <Link to="/terms" className="text-primary fw-semibold">Terms & Conditions</Link>
                </label>
              </div>

              {/* Submit Button */}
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
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            {/* Login Link */}
            <p className="text-center text-muted mb-0">
              Already have an account?{" "}
              <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
