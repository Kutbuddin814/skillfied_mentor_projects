import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import API from "../services/api";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  // Live validation helpers
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  // Strong password checks: 8+ chars, upper, lower, number, special char
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;

  const handleRegister = async (e) => {
    e.preventDefault();

    // Secondary Guard Validation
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
      const res = await API.post("/register", { name, email, password });
      console.log(res.data);

      setIsError(false);
      setStatusMsg("Account created! Redirecting to login...");

      setTimeout(() => {
        navigate("/");
      }, 1400);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Registration failed. Account may exist.");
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
            <UserPlus color="#16a34a" size={22} />
          </div>
          <h1 className="login-title">Create Account</h1>
          <p className="login-subtitle">Register to discover features</p>
        </div>

        <form onSubmit={handleRegister} className="login-form">
          {/* Name Field */}
          <div className="input-group">
            <label>Name</label>
            <div className={`input-box ${focusedField === "name" ? "focused" : ""} ${name && !isNameValid ? "invalid-field" : ""}`}>
              <User size={18} color={focusedField === "name" ? "#16a34a" : "#94a3b8"} className="icon-transition" />
              <input
                type="text"
                placeholder="Your full name"
                required
                disabled={isLoading}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField("")}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="input-group">
            <label>Email Address</label>
            <div className={`input-box ${focusedField === "email" ? "focused" : ""} ${email && !isEmailValid ? "invalid-field" : ""}`}>
              <Mail size={18} color={focusedField === "email" ? "#16a34a" : "#94a3b8"} className="icon-transition" />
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

          {/* Password Field */}
          <div className="input-group">
            <label>Password</label>
            <div className={`input-box ${focusedField === "password" ? "focused" : ""} ${password && !isPasswordValid ? "invalid-field" : ""}`}>
              <Lock size={18} color={focusedField === "password" ? "#16a34a" : "#94a3b8"} className="icon-transition" />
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

            {/* Dynamic visual indicator list for high-tier professional UX */}
            {password && (
              <div className="password-checklist">
                <span className={hasMinLength ? "valid" : "invalid"}>• 8+ Characters</span>
                <span className={hasUppercase ? "valid" : "invalid"}>• Uppercase (A-Z)</span>
                <span className={hasLowercase ? "valid" : "invalid"}>• Lowercase (a-z)</span>
                <span className={hasNumber ? "valid" : "invalid"}>• Number (0-9)</span>
                <span className={hasSpecial ? "valid" : "invalid"}>• Special (@, #, $, etc.)</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className={`login-btn ${isLoading ? "btn-loading" : ""}`}
            disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid}
            style={{ opacity: (!isNameValid || !isEmailValid || !isPasswordValid) ? 0.65 : 1 }}
          >
            {isLoading ? (
              <span className="btn-content-spinner">
                <Loader2 className="spinner" size={18} /> Building Account...
              </span>
            ) : (
              "Register"
            )}
          </button>

          <p className="login-footer">
            Already have an account?{" "}
            <Link to="/" className="animated-link">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;