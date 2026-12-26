import { ArrowLeft, Check, Package } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function PickupConfirmationPage() {
  const navigate = useNavigate();
  return <>
    <div className="otp-page-back-wrap">
      <button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/pickup-navigation")}>
        <ArrowLeft size={21} />
      </button>
    </div>
    <PhoneScreen title="Pickup Confirmed!" className="otp-screen pickup-confirmation-screen" backOutside>
      <div className="parcel-art"><Package size={54} /><span><Check size={18} /></span></div>
      <p className="screen-copy"><b>Items picked up successfully</b></p>
      <PrimaryButton to="/customer-navigation">Go to Customer</PrimaryButton>
    </PhoneScreen>
  </>;
}
