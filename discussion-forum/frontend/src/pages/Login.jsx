import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  AlertCircle
} from "lucide-react";
import { toast } from "react-toastify";

import API from "../services/api";
import socket from "../socket";

import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isCapsLockOn, setIsCapsLockOn] = useState(false);

  // Real-time client-side checks
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordFilled = password.length > 0;

  // Real-time Caps Lock Monitoring
  useEffect(() => {
    const checkCapsLock = (e) => {
      if (e.getModifierState && e.getModifierState("CapsLock")) {
        setIsCapsLockOn(true);
      } else {
        setIsCapsLockOn(false);
      }
    };

    window.addEventListener("keydown", checkCapsLock);
    return () => window.removeEventListener("keydown", checkCapsLock);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!isEmailValid) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.accessToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      socket.emit("join", res.data.user.id);
      toast.success("Welcome back! Loading your dashboard...");

      setTimeout(() => {
        navigate("/home");
      }, 1200);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Invalid credentials provided.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Premium Cinematic Background Elements */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blur-overlay"></div>

      <div className={`login-card ${isLoading ? "card-submitting" : ""}`}>
        <div className="login-header">
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to access your dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {/* Email Input Field Group */}
          <div className={`input-group ${focusedField === "email" || email ? "has-value" : ""}`}>
            <div
              className={`input-box ${focusedField === "email" ? "focused" : ""} ${
                email && !isEmailValid ? "invalid-field" : ""
              }`}
            >
              <Mail
                className="input-icon"
                size={18}
                color={focusedField === "email" ? "#4f46e5" : "#94a3b8"}
              />
              <input
                type="email"
                id="email"
                required
                disabled={isLoading}
                value={email}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label htmlFor="email" className="floating-label">Email Address</label>
            </div>
          </div>

          {/* Password Input Field Group */}
          <div className={`input-group ${focusedField === "password" || password ? "has-value" : ""}`}>
            <div className={`input-box ${focusedField === "password" ? "focused" : ""}`}>
              <Lock
                className="input-icon"
                size={18}
                color={focusedField === "password" ? "#4f46e5" : "#94a3b8"}
              />
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                required
                disabled={isLoading}
                value={password}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="password" className="floating-label">Password</label>
              
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={18} color="#94a3b8" />
                ) : (
                  <Eye size={18} color="#94a3b8" />
                )}
              </button>
            </div>
            
            {/* Caps Lock Smart Warning Context */}
            {isCapsLockOn && (
              <div className="caps-lock-warning">
                <AlertCircle size={12} />
                <span>Caps Lock is ON</span>
              </div>
            )}
          </div>

          {/* Premium Submission Interactive Button */}
          <button
            type="submit"
            className={`login-btn ${isLoading ? "btn-loading" : ""}`}
            disabled={isLoading || !isEmailValid || !isPasswordFilled}
          >
            {isLoading ? (
              <div className="btn-content-spinner">
                <Loader2 className="spinner" size={18} />
                <span>Authenticating...</span>
              </div>
            ) : (
              <span>Sign In</span>
            )}
          </button>

          <p className="login-footer">
            New around here?{" "}
            <Link to="/register" className="animated-link">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;