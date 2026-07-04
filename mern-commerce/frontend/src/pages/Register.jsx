import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus, Loader2, AlertCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import API from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [touchedFields, setTouchedFields] = useState({ name: false, email: false, password: false });

  // Real-time structural validation helpers
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  // High-fidelity password metrics
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;

  const handleBlur = (field) => {
    setFocusedField("");
    setTouchedFields(prev => ({ ...prev, [field]: true }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
      setIsError(true);
      setStatusMsg("Please ensure all fields satisfy validation requirements.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      await API.post("/auth/register", { name, email, password });
      setIsError(false);
      setStatusMsg("Account provisioned successfully! Transferring to authentication...");

      setTimeout(() => {
        navigate("/");
      }, 1600);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Registration failed. Principal identifier may already exist.");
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
          <div className="auth-brand-icon">
            <UserPlus size={22} />
          </div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Register to initialize your secure platform access</p>
        </div>

        <form onSubmit={handleRegister} className="auth-form" noValidate>
          {/* Name Input Group */}
          <div className="auth-input-group">
            <label className="auth-label">Full Name</label>
            <div className={`auth-input-wrapper 
              ${focusedField === "name" ? "wrapper-focused" : ""} 
              ${touchedFields.name && !isNameValid ? "wrapper-invalid" : ""}
              ${touchedFields.name && isNameValid ? "wrapper-valid" : ""}`}
            >
              <User size={18} className="auth-input-icon" />
              <input
                type="text"
                className="auth-input-field"
                placeholder="Enter your name"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("name")}
                onBlur={() => handleBlur("name")}
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
            </div>
          </div>

          {/* Email Input Group */}
          <div className="auth-input-group">
            <label className="auth-label">Email Address</label>
            <div className={`auth-input-wrapper 
              ${focusedField === "email" ? "wrapper-focused" : ""} 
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

          {/* Password Input Group */}
          <div className="auth-input-group">
            <label className="auth-label">Password</label>
            <div className={`auth-input-wrapper 
              ${focusedField === "password" ? "wrapper-focused" : ""} 
              ${touchedFields.password && !isPasswordValid ? "wrapper-invalid" : ""}
              ${touchedFields.password && isPasswordValid ? "wrapper-valid" : ""}`}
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

            {/* Interactive Security Checklist Matrix */}
            {password && (
              <div className="security-checklist-grid">
                <div className={`checklist-item ${hasMinLength ? "passed" : "failed"}`}>
                  <div className="bullet-indicator" /> 8+ Characters
                </div>
                <div className={`checklist-item ${hasUppercase ? "passed" : "failed"}`}>
                  <div className="bullet-indicator" /> Uppercase case (A-Z)
                </div>
                <div className={`checklist-item ${hasLowercase ? "passed" : "failed"}`}>
                  <div className="bullet-indicator" /> Lowercase case (a-z)
                </div>
                <div className={`checklist-item ${hasNumber ? "passed" : "failed"}`}>
                  <div className="bullet-indicator" /> Number (0-9)
                </div>
                <div className={`checklist-item ${hasSpecial ? "passed" : "failed"}`}>
                  <div className="bullet-indicator" /> Special character
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid}
          >
            {isLoading ? (
              <span className="btn-loading-flex">
                <Loader2 className="btn-spinner" size={16} /> Initializing Workspace...
              </span>
            ) : (
              "Create Account"
            )}
          </button>

          <p className="auth-footer-text">
            Already have an account?{" "}
            <Link to="/" className="auth-redirect-link">
              Sign In
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;