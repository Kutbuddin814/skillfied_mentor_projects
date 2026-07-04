import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [touchedFields, setTouchedFields] = useState({ email: false, password: false });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordFilled = password.length > 0;

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/products");
      }
    }
  }, [navigate]);

  const handleBlur = (field) => {
    setFocusedField("");
    setTouchedFields(prev => ({ ...prev, [field]: true }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!isEmailValid) {
      setIsError(true);
      setStatusMsg("Please provide a structurally valid email address format.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setIsError(false);
      setStatusMsg("Verification successful! Access granted.");

      setTimeout(() => {
        if (res.data.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/products");
        }
      }, 1400);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Invalid security credentials. Check inputs.");
    }
  };

  return (
    <div className="auth-container">
      {statusMsg && (
        <div className={`toast-notification ${isError ? "toast-error" : "toast-success"}`}>
          {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span className="toast-text">{statusMsg}</span>
        </div>
      )}

      <div className={`auth-card ${isLoading ? "auth-card-submitting" : ""}`}>
        <div className="auth-header">
          <div className="auth-brand-icon accent-blue-icon">
            <LogIn size={22} />
          </div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Provide your credentials to establish an authenticated terminal session</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form" noValidate>
          {/* Email Group */}
          <div className="auth-input-group">
            <label className="auth-label">Email Address</label>
            <div className={`auth-input-wrapper 
              ${focusedField === "email" ? "wrapper-focused blue-focus" : ""} 
              ${touchedFields.email && !isEmailValid ? "wrapper-invalid" : ""}
              ${touchedFields.email && isEmailValid ? "wrapper-valid" : ""}`}
            >
              <Mail size={18} className="auth-input-icon" />
              <input
                type="email"
                className="auth-input-field"
                placeholder="name@example.com"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("email")}
                onBlur={() => handleBlur("email")}
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>
          </div>

          {/* Password Group */}
          <div className="auth-input-group">
            <label className="auth-label">Password</label>
            <div className={`auth-input-wrapper 
              ${focusedField === "password" ? "wrapper-focused blue-focus" : ""}
              ${touchedFields.password && !isPasswordFilled ? "wrapper-invalid" : ""}`}
            >
              <Lock size={18} className="auth-input-icon" />
              <input
                type={showPassword ? "text" : "password"}
                className="auth-input-field password-field"
                placeholder="••••••••"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("password")}
                onBlur={() => handleBlur("password")}
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />
              {password && (
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="auth-submit-btn blue-btn"
            disabled={isLoading || !isEmailValid || !isPasswordFilled}
          >
            {isLoading ? (
              <span className="btn-loading-flex">
                <Loader2 className="btn-spinner" size={16} /> Negotiating handshake...
              </span>
            ) : (
              "Secure Login"
            )}
          </button>

          <p className="auth-footer-text">
            Don't have an account yet?{" "}
            <Link to="/register" className="auth-redirect-link blue-link">
              Create an Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;