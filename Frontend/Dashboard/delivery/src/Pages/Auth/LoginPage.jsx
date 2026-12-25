import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Smartphone } from "lucide-react";
import cartLogo from "../../assets/quickcart-cart-logo.png";
import "../../styles/AuthPages.css";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-labelledby="login-title">
        <Link className="auth-back" to="/welcome" aria-label="Back to welcome"><ArrowLeft size={21} /></Link>
        <Brand />
        <header className="auth-heading">
          <h1 id="login-title">Welcome Back!</h1>
          <p>Login to continue</p>
        </header>
        <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
          <label className="auth-input">
            <Smartphone size={18} aria-hidden="true" />
            <span className="sr-only">Phone number or email</span>
            <input aria-label="Phone number or email" placeholder="+91 Phone Number / Email" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="username" />
          </label>
          <label className="auth-input">
            <LockKeyhole size={18} aria-hidden="true" />
            <span className="sr-only">Password</span>
            <input aria-label="Password" type={showPassword ? "text" : "password"} placeholder="Password" autoComplete="current-password" />
            <button className="auth-icon-button" type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </label>
          <button className="auth-forgot" type="button">Forgot Password?</button>
          <button className="auth-submit" type="submit">Login</button>
        </form>
        <p className="auth-switch">Don’t have an account? <Link to="/register">Register</Link></p>
        <div className="auth-city" aria-hidden="true"><span /><span /><span /><span /><span /><i /></div>
      </section>
    </main>
  );
}

function Brand() {
  return <Link to="/welcome" className="auth-brand" aria-label="QuickCart"><img className="auth-brand-image" src={cartLogo} alt="" /><span>Quick<span>Cart</span></span></Link>;
}
