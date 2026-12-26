import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, Smartphone, UserRound } from "lucide-react";
import cartLogo from "../../assets/quickcart-cart-logo.png";
import "../../styles/AuthPages.css";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ fullName: "", phone: "", email: "", password: "" });
  const [error, setError] = useState("");

  const update = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value }));
    setError("");
  };

  const submit = (event) => {
    event.preventDefault();
    if (formData.phone.length !== 10) return setError("Enter a valid 10-digit phone number.");
    if (formData.password.length < 8) return setError("Password must contain at least 8 characters.");
    localStorage.setItem("quickcart-profile", JSON.stringify({ fullName: formData.fullName, phone: `+91 ${formData.phone}`, email: formData.email }));
    navigate("/verify-otp", { state: { registration: formData } });
  };

  return (
    <main className="auth-page">
      <div className="register-page-back-wrap">
        <Link className="register-page-back" to="/welcome" aria-label="Back to welcome"></Link>
      </div>
      <section className="auth-shell auth-shell-register" aria-labelledby="register-title">
        <Brand />
        <header className="auth-heading">
          <h1 id="register-title">Create Account</h1>
        </header>
        <form className="auth-form" onSubmit={submit}>
          <label className="auth-input">
            <UserRound size={18} aria-hidden="true" />
            <span className="sr-only">Full name</span>
            <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={update} autoComplete="name" required />
          </label>
          <label className="auth-input">
            <Smartphone size={18} aria-hidden="true" />
            <span className="sr-only">Phone number</span>
            <span className="auth-country">+91</span><span className="auth-divider" />
            <input name="phone" type="tel" inputMode="numeric" placeholder="Phone Number" value={formData.phone} onChange={update} autoComplete="tel-national" required />
          </label>
          <label className="auth-input">
            <Mail size={18} aria-hidden="true" />
            <span className="sr-only">Email address</span>
            <input name="email" type="email" placeholder="Email Address" value={formData.email} onChange={update} autoComplete="email" required />
          </label>
          <label className="auth-input">
            <LockKeyhole size={18} aria-hidden="true" />
            <span className="sr-only">Password</span>
            <input name="password" type={showPassword ? "text" : "password"} placeholder="Password" value={formData.password} onChange={update} autoComplete="new-password" minLength={8} required />
            <button className="auth-icon-button" type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit">Register</button>
        </form>
        <p className="auth-switch">Already a partner? <Link to="/login">Login</Link></p>
      </section>
    </main>
  );
}

function Brand() {
  return <Link to="/welcome" className="auth-brand" aria-label="QuickCart"><img className="auth-brand-image" src={cartLogo} alt="" /><span>Quick<span>Cart</span></span></Link>;
}
