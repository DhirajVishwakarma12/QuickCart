import { Check, Package } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function DeliveryConfirmationPage() {
  const navigate = useNavigate();
  return <PhoneScreen title="Delivery Successful!" backTo="/customer-navigation"><div className="parcel-art"><Package size={54} /><span><Check size={18} /></span></div><p className="screen-copy"><b>Order #QC1025 delivered</b></p><PrimaryButton to="/orders">Done</PrimaryButton></PhoneScreen>;
}
