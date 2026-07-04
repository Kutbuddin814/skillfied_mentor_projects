import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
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
      setStatusMsg("Login successful! Redirecting...");

      setTimeout(() => {
        navigate("/projects");
      }, 1400);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="login-container">
      {statusMsg && (
        <div className={`snackbar ${isError ? "error" : "success"}`}>
          {isError ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{statusMsg}</span>
        </div>
      )}

      <div className={`login-card ${isLoading ? "card-submitting" : ""}`}>
        <div className="login-header">
          <div className="login-icon animate-pop">
            <LogIn color="var(--accent-blue)" size={20} />
          </div>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to access your platform</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label>Email Address</label>
            <div className={`input-box ${focusedField === "email" ? "focused" : ""} ${email && !isEmailValid ? "invalid-field" : ""}`}>
              <Mail size={16} color={focusedField === "email" ? "var(--accent-blue)" : "var(--auth-muted)"} className="icon-transition" />
              <input
                type="email"
                placeholder="name@example.com"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className={`input-box ${focusedField === "password" ? "focused" : ""}`}>
              <Lock size={16} color={focusedField === "password" ? "var(--accent-blue)" : "var(--auth-muted)"} className="icon-transition" />
              <input
                type="password"
                placeholder="••••••••"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className={`login-btn ${isLoading ? "btn-loading" : ""}`}
            disabled={isLoading || !isEmailValid || !isPasswordFilled}
            style={{ opacity: (!isEmailValid || !isPasswordFilled) ? 0.4 : 1 }}
          >
            {isLoading ? (
              <span className="btn-content-spinner">
                <Loader2 className="spinner" size={16} /> Authenticating...
              </span>
            ) : (
              "Login"
            )}
          </button>

          <p className="login-footer">
            Don't have an account yet?{" "}
            <Link to="/register" className="animated-link">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;