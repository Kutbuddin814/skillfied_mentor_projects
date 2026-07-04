import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

  // Structural Form Validations
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const isPasswordValid = hasMinLength && hasUppercase && hasLowercase && hasNumber && hasSpecial;

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
      setIsError(true);
      setStatusMsg("Form validations failed. Review input constraints.");
      return;
    }

    setIsLoading(true);
    setStatusMsg("");

    try {
      await API.post("/auth/register", { name, email, password });
      setIsError(false);
      setStatusMsg("Account constructed! Relocating to login panel...");

      setTimeout(() => {
        navigate("/");
      }, 1400);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      setIsError(true);
      setStatusMsg(error.response?.data?.message || "Registration failed. Record might exist.");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className={`auth-card ${isLoading ? "card-submitting" : ""}`}>
        
        <div className="auth-header">
          <div className="brand-logo-wrapper" style={{ background: "rgba(0, 186, 124, 0.1)" }}>
            <UserPlus color="#00ba7c" size={22} />
          </div>
          <h1 className="auth-title">Join the Space</h1>
        </div>

        <div className="auth-tabs">
          <button className="auth-tab-btn" onClick={() => navigate("/")}>Sign In</button>
          <button className="auth-tab-btn active green-theme">Create Account</button>
        </div>

        {statusMsg && (
          <div className={`x-banner ${isError ? "error" : "success"}`}>
            {isError ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
            <span>{statusMsg}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="x-form-layout">
          {/* User Name Input */}
          <div className="x-input-container">
            <div className={`x-input-wrapper ${focusedField === "name" ? "focused green-focus" : ""} ${name && !isNameValid ? "invalid-border" : ""}`}>
              <User size={18} color={focusedField === "name" ? "#00ba7c" : "#71767b"} className="x-input-icon" />
              <div className="x-input-body">
                <label>Name</label>
                <input
                  type="text"
                  value={name}
                  disabled={isLoading}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField("")}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Email Address Input */}
          <div className="x-input-container">
            <div className={`x-input-wrapper ${focusedField === "email" ? "focused green-focus" : ""} ${email && !isEmailValid ? "invalid-border" : ""}`}>
              <Mail size={18} color={focusedField === "email" ? "#00ba7c" : "#71767b"} className="x-input-icon" />
              <div className="x-input-body">
                <label>Email Address</label>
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

          {/* Password Input with Dynamic Checklist */}
          <div className="x-input-container">
            <div className={`x-input-wrapper ${focusedField === "password" ? "focused green-focus" : ""} ${password && !isPasswordValid ? "invalid-border" : ""}`}>
              <Lock size={18} color={focusedField === "password" ? "#00ba7c" : "#71767b"} className="x-input-icon" />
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

            {password && (
              <div className="x-checklist-panel" style={{ marginTop: "10px" }}>
                <div className={`x-checklist-item ${hasMinLength ? "met" : "unmet"}`}>• 8+ Chars</div>
                <div className={`x-checklist-item ${hasUppercase ? "met" : "unmet"}`}>• ABC Uppercase</div>
                <div className={`x-checklist-item ${hasLowercase ? "met" : "unmet"}`}>• abc Lowercase</div>
                <div className={`x-checklist-item ${hasNumber ? "met" : "unmet"}`}>• 0-9 Numeric</div>
                <div className={`x-checklist-item ${hasSpecial ? "met" : "unmet"}`}>• #@$ Special</div>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="x-action-btn green-btn"
            disabled={isLoading || !isNameValid || !isEmailValid || !isPasswordValid}
          >
            {isLoading ? (
              <>
                <Loader2 className="spinner-icon" size={16} /> Spinning Up...
              </>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;