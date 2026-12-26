import { ArrowLeft, Check, Package } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function DeliveryConfirmationPage() {
  const navigate = useNavigate();
  return <>
    <div className="otp-page-back-wrap">
      <button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/customer-navigation")}>
        <ArrowLeft size={21} />
      </button>
    </div>
    <PhoneScreen title="Delivery Successful!" className="otp-screen delivery-confirmation-screen" backOutside>
      <div className="parcel-art"><Package size={54} /><span><Check size={18} /></span></div>
      <p className="screen-copy"><b>Order #QC1025 delivered</b></p>
      <PrimaryButton to="/orders">Done</PrimaryButton>
    </PhoneScreen>
  </>;
}
