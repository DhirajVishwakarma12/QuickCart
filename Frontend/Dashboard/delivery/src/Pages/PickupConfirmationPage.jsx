import { Check, Package } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function PickupConfirmationPage() {
  const navigate = useNavigate();
  return <PhoneScreen title="Pickup Confirmed!" backTo="/pickup-navigation"><div className="parcel-art"><Package size={54} /><span><Check size={18} /></span></div><p className="screen-copy"><b>Items picked up successfully</b></p><PrimaryButton to="/customer-navigation">Go to Customer</PrimaryButton></PhoneScreen>;
}
