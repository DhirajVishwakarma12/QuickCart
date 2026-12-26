import { useState } from "react";
import { ArrowLeft, Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function VehicleDetailsPage() {
  const [type, setType] = useState("Bike");
  const navigate = useNavigate();

  return <div className="vehicle-page-wrap">
    <div className="otp-page-back-wrap">
      <button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/kyc")}>
        <ArrowLeft size={21} />
      </button>
    </div>
    <PhoneScreen title="Vehicle Details" className="vehicle-screen" backOutside>
      <label className="mini-label">Vehicle Type<select value={type} onChange={(event) => setType(event.target.value)}><option>Bike</option><option>Scooter</option><option>Bicycle</option></select></label>
      <label className="mini-label">Vehicle Number<input defaultValue="MH01AB1234" /></label>
      <label className="mini-label">Upload RC Document<label className="mini-upload"><Camera size={17} /> Upload Document<input type="file" accept="image/*,.pdf" /></label></label>
      <PrimaryButton to="/verification-status">Continue</PrimaryButton>
    </PhoneScreen>
  </div>;
}
