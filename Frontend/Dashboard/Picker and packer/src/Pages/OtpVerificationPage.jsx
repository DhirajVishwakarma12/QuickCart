import { useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "../styles/AuthPages.css";

export default function OtpVerificationPage() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const phone = location.state?.registration?.phone;

  function submit(event) {
    event.preventDefault();
    if (otp.length !== 6) {
      setError("Enter the 6-digit code to continue.");
      return;
    }
    navigate("/home", { replace: true });
  }

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-labelledby="otp-title">
        <Link className="auth-back" to="/register" aria-label="Back to registration"><ArrowLeft size={19} /></Link>
        <header className="auth-heading otp-heading">
          <ShieldCheck size={34} aria-hidden="true" />
          <h1 id="otp-title">Verify your phone</h1>
          <p>Enter the 6-digit code sent to {phone ? `+91 ${phone}` : "your phone"}.</p>
        </header>
        <form className="auth-form" onSubmit={submit}>
          <label className="auth-input otp-input">
            <span className="sr-only">Six-digit verification code</span>
            <input aria-label="Six-digit verification code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="Enter code" value={otp} onChange={(event) => { setOtp(event.target.value.replace(/\D/g, "")); setError(""); }} required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit">Verify and continue</button>
        </form>
        <p className="auth-switch">Demo flow: enter any 6 digits to continue.</p>
      </section>
    </main>
  );
}
