import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Loader2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react";
import { toast } from "react-toastify";

import API from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isCapsLockOn, setIsCapsLockOn] = useState(false);

  // Client-Side Validation Rules
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const passwordRules = {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const isPasswordValid = Object.values(passwordRules).every(Boolean);

  // Caps Lock Context Detection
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

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!isNameValid) {
      toast.error("Please enter a valid name (minimum 2 characters).");
      return;
    }
    if (!isEmailValid) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!isPasswordValid) {
      toast.error("Please satisfy all password security rules.");
      return;
    }

    setIsLoading(true);

    try {
      await API.post("/auth/register", { name, email, password });
      toast.success("Account created successfully!");
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Registration failed. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* High-End Motion Aesthetics */}
      <div className="bg-blob blob-register-1"></div>
      <div className="bg-blob blob-register-2"></div>
      <div className="bg-blur-overlay"></div>

      <div className={`login-card register-card ${isLoading ? "card-submitting" : ""}`}>
        <div className="login-header">
          <h1 className="login-title">Create Account</h1>
          <p className="login-subtitle">Join us to get started with your dashboard</p>
        </div>

        <form onSubmit={handleRegister} className="login-form">
          {/* Full Name Input Field */}
          <div className={`input-group ${focusedField === "name" || name ? "has-value" : ""}`}>
            <div className={`input-box ${focusedField === "name" ? "focused" : ""}`}>
              <User
                className="input-icon"
                size={18}
                color={focusedField === "name" ? "#16a34a" : "#94a3b8"}
              />
              <input
                type="text"
                id="name"
                required
                disabled={isLoading}
                value={name}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="name" className="floating-label">Full Name</label>
            </div>
          </div>

          {/* Email Address Input Field */}
          <div className={`input-group ${focusedField === "email" || email ? "has-value" : ""}`}>
            <div
              className={`input-box ${focusedField === "email" ? "focused" : ""} ${
                email && !isEmailValid ? "invalid-field" : ""
              }`}
            >
              <Mail
                className="input-icon"
                size={18}
                color={focusedField === "email" ? "#16a34a" : "#94a3b8"}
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

          {/* Secure Password Field */}
          <div className={`input-group ${focusedField === "password" || password ? "has-value" : ""}`}>
            <div className={`input-box ${focusedField === "password" ? "focused" : ""}`}>
              <Lock
                className="input-icon"
                size={18}
                color={focusedField === "password" ? "#16a34a" : "#94a3b8"}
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
                {showPassword ? <EyeOff size={18} color="#94a3b8" /> : <Eye size={18} color="#94a3b8" />}
              </button>
            </div>

            {isCapsLockOn && (
              <div className="caps-lock-warning">
                <AlertCircle size={12} />
                <span>Caps Lock is active</span>
              </div>
            )}

            {/* Micro-Interaction Security Checklist Component */}
            {password && (
              <div className="password-checklist">
                <div className={`rule-item ${passwordRules.minLength ? "valid" : ""}`}>
                  {passwordRules.minLength ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>8+ Characters</span>
                </div>
                <div className={`rule-item ${passwordRules.uppercase ? "valid" : ""}`}>
                  {passwordRules.uppercase ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>Uppercase Letter</span>
                </div>
                <div className={`rule-item ${passwordRules.lowercase ? "valid" : ""}`}>
                  {passwordRules.lowercase ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>Lowercase Letter</span>
                </div>
                <div className={`rule-item ${passwordRules.number ? "valid" : ""}`}>
                  {passwordRules.number ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>Contains Number</span>
                </div>
                <div className={`rule-item ${passwordRules.special ? "valid" : ""}`}>
                  {passwordRules.special ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                  <span>Special Character</span>
                </div>
              </div>
            )}
          </div>

          {/* Submission Control Core */}
          <button
            type="submit"
            className="login-btn register-btn"
            disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid}
          >
            {isLoading ? (
              <div className="btn-content-spinner">
                <Loader2 className="spinner" size={18} />
                <span>Creating Account...</span>
              </div>
            ) : (
              <span>Get Started</span>
            )}
          </button>

          <p className="login-footer">
            Already have an account?{" "}
            <Link to="/" className="animated-link register-link">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;