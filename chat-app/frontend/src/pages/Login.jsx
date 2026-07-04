import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
      setStatusMsg("Please fill in a structurally sound email format.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      setIsError(false);
      setStatusMsg("Identity authenticated. Decrypting environment...");

      setTimeout(() => {
        navigate("/chat");
      }, 1400);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Invalid credentials. Access Denied.");
    }
  };

  return (
    <div className="login-container">
      {/* Background Neon Blurs for UI Depth */}
      <div className="bg-glow-orb target-orb-1"></div>
      <div className="bg-glow-orb target-orb-2"></div>

      {statusMsg && (
        <div className={`snackbar ${isError ? "error" : "success"}`}>
          {isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{statusMsg}</span>
        </div>
      )}

      <div className={`login-card ${isLoading ? "card-submitting" : ""}`}>
        <div className="login-header">
          <div className="login-icon animate-pop">
            <LogIn size={20} />
          </div>
          <h1 className="login-title">Initialize Session</h1>
          <p className="login-subtitle">Provide your credentials to establish secure link</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Secure Identifier</label>
            <div className={`input-box ${focusedField === "email" ? "focused" : ""} ${email && !isEmailValid ? "invalid-field" : ""}`}>
              <Mail size={16} className="icon-transition" />
              <input
                type="email"
                placeholder="identity@domain.com"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Security Key</label>
            <div className={`input-box ${focusedField === "password" ? "focused" : ""}`}>
              <Lock size={16} className="icon-transition" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="toggle-visibility-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={isLoading || !isEmailValid || !isPasswordFilled}
          >
            {isLoading ? (
              <span className="btn-content-spinner">
                <Loader2 className="spinner" size={16} /> Authenticating...
              </span>
            ) : (
              <span className="btn-normal-text">Establish Connection</span>
            )}
          </button>

          <p className="login-footer">
            New agent to the system?{" "}
            <Link to="/register" className="animated-link">
              Create Account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;