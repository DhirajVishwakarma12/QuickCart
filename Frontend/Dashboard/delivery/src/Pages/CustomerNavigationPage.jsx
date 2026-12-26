import { MapPin } from "lucide-react";
import PhoneScreen from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function CustomerNavigationPage() {
  const navigate = useNavigate();
  return <PhoneScreen title="Customer Navigation" backTo="/pickup-confirmation"><div className="map-art"><i className="map-street street-a" /><i className="map-street street-b" /><i className="map-blue-route" /><span className="map-pin pin-a">●</span><span className="map-pin pin-b">●</span><b className="distance-bubble">1.5 km • 6 min</b></div><div className="map-note"><MapPin size={15} /><b>Go to customer</b></div><button className="screen-primary" onClick={() => navigate("/delivery-confirmation")}>Confirm Delivery</button></PhoneScreen>;
}
