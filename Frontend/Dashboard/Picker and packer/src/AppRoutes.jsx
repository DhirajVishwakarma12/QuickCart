import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Onboarding from "./Pages/OnboradingPage";
import LoginScreenPage from "./Pages/Auth/LoginPage";
import RegisterPage from "./Pages/Auth/RegisterPage";
import ForgotPasswordPage from "./Pages/Auth/ForgotPasswordPage";
import OtpVerificationPage from "./Pages/OtpVerificationPage";
import PickerHomePage from "./Pages/PickerHomePage";
import PickerPages from "./Pages/PickerPages";
import cartLogo from "./assets/quickcart-cart-logo.png";
import "./styles/StartupLoader.css";

function StartupLoader() {
  return (
    <main className="startup-loader" role="status" aria-live="polite" aria-label="Loading PickerPacker">
      <img className="startup-loader__logo" src={cartLogo} alt="" />
      <div className="startup-loader__track" aria-hidden="true"><span /></div>
      <p>Getting things ready...</p>
    </main>
  );
}

export default function AppRoutes() {
  const location = useLocation();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    const timer = window.setTimeout(() => setReady(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return <StartupLoader />;

  return (
    <div className="route-transition" key={location.pathname}>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/welcome" element={<Onboarding />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-otp" element={<OtpVerificationPage />} />
        <Route path="/login" element={<LoginScreenPage />} />
        <Route path="/home" element={<PickerHomePage />} />
        <Route path="/pages" element={<PickerPages />} />
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </div>
  );
}
