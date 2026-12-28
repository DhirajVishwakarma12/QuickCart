import { useState } from "react";
import { ArrowLeft, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import "../../styles/AuthPages.css";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-labelledby="forgot-title">
        <Link className="auth-back" to="/login" aria-label="Back to login"><ArrowLeft size={19} /></Link>
        <header className="auth-heading">
          <h1 id="forgot-title">Reset your password</h1>
          <p>Enter the phone number or email linked to your account.</p>
        </header>
        {sent ? (
          <p className="auth-success" role="status">If an account matches those details, password reset instructions will be sent.</p>
        ) : (
          <form className="auth-form" onSubmit={submit}>
            <label className="auth-input">
              <Smartphone size={18} aria-hidden="true" />
              <span className="sr-only">Phone number or email</span>
              <input aria-label="Phone number or email" placeholder="Phone Number / Email" autoComplete="username" required />
            </label>
            <button className="auth-submit" type="submit">Send reset instructions</button>
          </form>
        )}
        <p className="auth-switch">Remembered it? <Link to="/login">Back to login</Link></p>
      </section>
    </main>
  );
}
