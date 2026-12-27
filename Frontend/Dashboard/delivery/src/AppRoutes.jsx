import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import DeliveryPages from "./Pages/DeliveryPages";
import OtpVerificationPage from "./Pages/OtpVerificationPage";
import KycVerificationPage from "./Pages/KycVerificationPage";
import VehicleDetailsPage from "./Pages/VehicleDetailsPage";
import VerificationStatusPage from "./Pages/VerificationStatusPage";
import LoginScreenPage from "./Pages/LoginScreenPage";
import HomeDashboardPage from "./Pages/HomeDashboardPage";
import OrderRequestPage from "./Pages/OrderRequestPage";
import OrderDetailsPage from "./Pages/OrderDetailsPage";
import PickupNavigationPage from "./Pages/PickupNavigationPage";
import PickupConfirmationPage from "./Pages/PickupConfirmationPage";
import CustomerNavigationPage from "./Pages/CustomerNavigationPage";
import DeliveryConfirmationPage from "./Pages/DeliveryConfirmationPage";
import OrdersPage from "./Pages/OrdersPage";
import EarningsPage from "./Pages/EarningsPage";
import PayoutsPage from "./Pages/PayoutsPage";
import ProfilePage from "./Pages/ProfilePage";
import SupportPage from "./Pages/SupportPage";
import SettingsPage from "./Pages/SettingsPage";
import BankDetailsPage from "./Pages/BankDetailsPage";
import Onboarding from "./Pages/Onboarding";
import RegisterPage from "./Pages/Auth/RegisterPage";
import onboardingBackground from "./assets/QuickCart-Background.webp";
import cartLogo from "./assets/quickcart-cart-logo.png";
import "./styles/StartupLoader.css";

function StartupLoader() {
  return (
    <main className="startup-loader" role="status" aria-live="polite" aria-label="Loading QuickCart">
      <img className="startup-loader__logo" src={cartLogo} alt="" />
      <div className="startup-loader__track" aria-hidden="true"><span /></div>
      <p>Getting things ready...</p>
    </main>
  );
}

function AppRoutes() {
  const location = useLocation();
  const [isReady, setIsReady] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.getItem("quickcart-theme") === "dark" ? "dark" : "light";
  }, []);
  useEffect(() => {
    let active = true;
    const pageLoaded = document.readyState === "complete"
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
    const imageLoaded = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve();
      image.src = onboardingBackground;
      if (image.complete) resolve();
    });

    Promise.all([pageLoaded, imageLoaded, new Promise((resolve) => window.setTimeout(resolve, 900))])
      .then(() => { if (active) setIsReady(true); });
    return () => { active = false; };
  }, []);

  if (!isReady) return <StartupLoader />;

  return (
    <div className="route-transition" key={location.pathname}>
    <Routes>
      <Route path="/" element={<Onboarding />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-otp" element={<OtpVerificationPage />} />
      <Route path="/kyc" element={<KycVerificationPage />} />
      <Route path="/vehicle" element={<VehicleDetailsPage />} />
      <Route path="/verification-status" element={<VerificationStatusPage />} />
      <Route path="/login" element={<LoginScreenPage />} />
      <Route path="/home" element={<HomeDashboardPage />} />
      <Route path="/order-requests" element={<OrderRequestPage />} />
      <Route path="/order-details" element={<OrderDetailsPage />} />
      <Route path="/pickup-navigation" element={<PickupNavigationPage />} />
      <Route path="/pickup-confirmation" element={<PickupConfirmationPage />} />
      <Route path="/customer-navigation" element={<CustomerNavigationPage />} />
      <Route path="/delivery-confirmation" element={<DeliveryConfirmationPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/earnings" element={<EarningsPage />} />
      <Route path="/payouts" element={<PayoutsPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/bank-details" element={<BankDetailsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </div>
  );
}

export default AppRoutes;
