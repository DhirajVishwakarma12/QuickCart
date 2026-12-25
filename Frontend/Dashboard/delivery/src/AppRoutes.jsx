import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Onboarding from "./Pages/Onboarding";
import LoginPage from "./Pages/Auth/LoginPage";
import RegisterPage from "./Pages/Auth/RegisterPage"

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/welcome" replace />} />

      <Route path="/welcome" element={<Onboarding />} />

      {/* Registration */}
      <Route path="/register" element={<RegisterPage/>} />

      {/* Login */}
      <Route path="/login" element={<LoginPage />} />

      {/* <Route path="*" element={<Navigate to="/welcome" replace />} /> */}
    </Routes>
  );
}

export default AppRoutes;
