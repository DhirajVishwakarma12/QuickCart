import { useState } from "react";
import { ArrowLeft, Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function VehicleDetailsPage() {
  const savedVehicle = JSON.parse(localStorage.getItem("quickcart-vehicle") || "{}");
  const [type, setType] = useState(savedVehicle.type || "Bike");
  const [details, setDetails] = useState({ registration: savedVehicle.registration || "", model: savedVehicle.model || "", color: savedVehicle.color || "", licence: savedVehicle.licence || "" });
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  const update = (key) => (event) => setDetails((current) => ({ ...current, [key]: event.target.value }));
  const save = () => {
    localStorage.setItem("quickcart-vehicle", JSON.stringify({ type, ...details }));
    setSaved(true);
  };

  return <div className="vehicle-page-wrap">
    <div className="otp-page-back-wrap">
      <button className="phone-page-back" aria-label="Go back" onClick={() => navigate("/profile")}>
        <ArrowLeft size={21} />
      </button>
    </div>
    <PhoneScreen title="Vehicle Details" className="vehicle-screen" backOutside>
      <label className="mini-label">Vehicle Type<select value={type} onChange={(event) => setType(event.target.value)}><option>Bike</option><option>Scooter</option><option>Bicycle</option></select></label>
      <label className="mini-label">Registration Number<input value={details.registration} onChange={update("registration")} placeholder="e.g. MH01AB1234" /></label>
      <label className="mini-label">Make and Model<input value={details.model} onChange={update("model")} placeholder="e.g. Honda Activa" /></label>
      <label className="mini-label">Vehicle color<input value={details.color} onChange={update("color")} placeholder="Enter vehicle color" /></label>
      <label className="mini-label">Driving licence number<input value={details.licence} onChange={update("licence")} placeholder="Enter licence number" /></label>
      <label className="mini-label">Upload RC Document<label className="mini-upload"><Camera size={17} /> Upload Document<input type="file" accept="image/*,.pdf" /></label></label>
      <PrimaryButton onClick={save}>{saved ? "Vehicle Details Saved" : "Save Vehicle Details"}</PrimaryButton>
      {saved && <button className="screen-link" onClick={() => navigate("/profile")}>View in Profile</button>}
    </PhoneScreen>
  </div>;
}
