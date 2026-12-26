import { useState } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function OtpVerificationPage() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  return <>
    <div className="otp-page-back-wrap"><button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/register")}><ArrowLeft size={21} /></button></div>
    <PhoneScreen title="Verify Your Phone" className="otp-screen" backOutside>
    <p className="screen-copy">Enter the 6 digit OTP sent to<br /><b>+91 98765 43210</b></p>
    <input className="otp-box" aria-label="OTP" maxLength={6} inputMode="numeric" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))} placeholder="1  2  3  4  5  6" />
    <PrimaryButton to="/kyc">Verify OTP</PrimaryButton>
    <button className="screen-link">Resend OTP (00:30)</button>
    <p className="secure"><ShieldCheck size={13} /> Secure &amp; Encrypted</p>
  </PhoneScreen>
  </>;
}
