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
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Live validation helpers
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  // Strong password checks
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!isNameValid) {
      setIsError(true);
      setStatusMsg("Please enter a valid name (at least 2 characters).");
      return;
    }
    if (!isEmailValid) {
      setIsError(true);
      setStatusMsg("Please enter a valid email address.");
      return;
    }
    if (!isPasswordValid) {
      setIsError(true);
      setStatusMsg("Password requirements not met.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      await API.post("/auth/register", { name, email, password });
      setIsError(false);
      setStatusMsg("Account provisioned successfully! Redirecting...");

      setTimeout(() => {
        navigate("/");
      }, 1400);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Registration failed. Node name may be taken.");
    }
  };

  return (
    <div className="register-container">
      {/* Background Neon Blurs for Visual Layer Depth */}
      <div className="bg-glow-orb register-orb-1"></div>
      <div className="bg-glow-orb register-orb-2"></div>

      {statusMsg && (
        <div className={`register-snackbar ${isError ? "error" : "success"}`}>
          {isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{statusMsg}</span>
        </div>
      )}

      <div className={`register-card ${isLoading ? "card-submitting" : ""}`}>
        <div className="register-header">
          <div className="register-icon animate-pop">
            <UserPlus size={20} />
          </div>
          <h1 className="register-title">Create Identity</h1>
          <p className="register-subtitle">Provision a secure terminal account connection</p>
        </div>

        <form onSubmit={handleRegister} className="register-form">
          {/* Name Field */}
          <div className="register-input-group">
            <label>User Handle</label>
            <div className={`register-input-box ${focusedField === "name" ? "focused" : ""} ${name && !isNameValid ? "invalid-field" : ""}`}>
              <User size={16} className="icon-transition" />
              <input
                type="text"
                placeholder="Your full name or alias"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="register-input-group">
            <label>Secure Identifier (Email)</label>
            <div className={`register-input-box ${focusedField === "email" ? "focused" : ""} ${email && !isEmailValid ? "invalid-field" : ""}`}>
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

          {/* Password Field */}
          <div className="register-input-group">
            <label>Cryptographic Passkey</label>
            <div className={`register-input-box ${focusedField === "password" ? "focused" : ""} ${password && !isPasswordValid ? "invalid-field" : ""}`}>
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
                className="register-visibility-btn"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Real-time Requirement Verification Checklist Grid */}
            {password && (
              <div className="password-checklist">
                <span className={hasMinLength ? "valid" : "invalid"}>
                  <span className="bullet">{hasMinLength ? "✓" : "○"}</span> 8+ Characters
                </span>
                <span className={hasUppercase ? "valid" : "invalid"}>
                  <span className="bullet">{hasUppercase ? "✓" : "○"}</span> Uppercase (A-Z)
                </span>
                <span className={hasLowercase ? "valid" : "invalid"}>
                  <span className="bullet">{hasLowercase ? "✓" : "○"}</span> Lowercase (a-z)
                </span>
                <span className={hasNumber ? "valid" : "invalid"}>
                  <span className="bullet">{hasNumber ? "✓" : "○"}</span> Number (0-9)
                </span>
                <span className={hasSpecial ? "valid" : "invalid"}>
                  <span className="bullet">{hasSpecial ? "✓" : "○"}</span> Special Key
                </span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="register-btn"
            disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid}
          >
            {isLoading ? (
              <span className="btn-content-spinner">
                <Loader2 className="spinner" size={16} /> Provisioning Node...
              </span>
            ) : (
              <span className="btn-normal-text">Authorize Registration</span>
            )}
          </button>

          <p className="register-footer">
            Already recorded in system log?{" "}
            <Link to="/" className="animated-link">
              Return to Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;