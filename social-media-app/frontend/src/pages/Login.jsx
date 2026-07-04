import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import API from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordFilled = password.length > 0;

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!isEmailValid) {
      setIsError(true);
      setStatusMsg("Please enter a valid email format.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.accessToken);

      setIsError(false);
      setStatusMsg("Success! Accessing secure gateway...");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Invalid credentials. Please verify details.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className={`auth-card ${isLoading ? "card-submitting" : ""}`}>
        
        <div className="auth-header">
          <div className="brand-logo-wrapper">
            <LogIn color="#1d9bf0" size={22} />
          </div>
          <h1 className="auth-title">Happening Now</h1>
        </div>

        {/* Tabbed Component Architecture switching view inline */}
        <div className="auth-tabs">
          <button className="auth-tab-btn active blue-theme">Sign In</button>
          <button className="auth-tab-btn" onClick={() => navigate("/register")}>Create Account</button>
        </div>

        {statusMsg && (
          <div className={`x-banner ${isError ? "error" : "success"}`}>
            {isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
            <span>{statusMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="x-form-layout">
          {/* Email Input Field */}
          <div className="x-input-container">
            <div className={`x-input-wrapper ${focusedField === "email" ? "focused blue-focus" : ""} ${email && !isEmailValid ? "invalid-border" : ""}`}>
              <Mail size={18} color={focusedField === "email" ? "#1d9bf0" : "#71767b"} className="x-input-icon" />
              <div className="x-input-body">
                <label>Email</label>
                <input
                  type="email"
                  value={email}
                  disabled={isLoading}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField("")}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Password Input Field */}
          <div className="x-input-container">
            <div className={`x-input-wrapper ${focusedField === "password" ? "focused blue-focus" : ""}`}>
              <Lock size={18} color={focusedField === "password" ? "#1d9bf0" : "#71767b"} className="x-input-icon" />
              <div className="x-input-body">
                <label>Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  disabled={isLoading}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField("")}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button
                type="button"
                className="x-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="x-action-btn blue-btn"
            disabled={isLoading || !isEmailValid || !isPasswordFilled}
          >
            {isLoading ? (
              <>
                <Loader2 className="spinner-icon" size={16} /> Entering...
              </>
            ) : (
              "Log In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;