import { ArrowLeft, Check, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function VerificationStatusPage() {
  const navigate = useNavigate();
  return <div className="otp-page-wrap">
    <div className="otp-page-back-wrap">
      <button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/vehicle")}><ArrowLeft size={21} /></button>
    </div>
    <PhoneScreen title="Verification Pending" className="verification-status-screen" backOutside>
      <div className="big-check"><Check size={39} /></div>
      <p className="screen-copy"><b>Your documents are under review.</b><br />You will be notified soon.</p>
      <div className="status-pill"><Clock3 size={15} /> Usually takes 1–2 hours</div>
      <PrimaryButton to="/home">Back to Home</PrimaryButton>
    </PhoneScreen>
  </div>;
}
