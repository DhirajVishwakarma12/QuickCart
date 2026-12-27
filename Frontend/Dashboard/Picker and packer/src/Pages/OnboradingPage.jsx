
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Button from "../components/common/Button";
import "./../styles/Onboarding.css";

import background from "../assets/QuickCart-Background.webp";

const Onboarding = () => {
  const navigate = useNavigate();

  return (
    <main
      className="onboarding-page"
      style={{
        "--onboarding-bg": `url("${background}")`,
      }}
    >
      <section className="onboarding-action-container">

        <Button
          variant="primary"
          onClick={() => navigate("/register")}
        >
          Get Started
          <ArrowRight size={22} />
        </Button>

        <p className="partner-login">
          Already a partner?

          <button
            type="button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </p>

        <div className="onboarding-tagline">
          <span></span>
          <p>Deliver. Earn. Grow.</p>
          <span></span>
        </div>

      </section>
    </main>
  );
};


export default Onboarding;
