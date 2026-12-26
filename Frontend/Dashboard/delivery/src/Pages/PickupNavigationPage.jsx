import { MapPin } from "lucide-react";
import PhoneScreen from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function PickupNavigationPage() {
  const navigate = useNavigate();
  return <PhoneScreen title="Pickup Navigation" backTo="/order-details"><MapArt distance="2.1 km • 7 min" /><div className="map-note"><MapPin size={15} /><b>Reach the store and confirm pickup</b></div><button className="screen-primary" onClick={() => navigate("/pickup-confirmation")}>Confirm Pickup</button></PhoneScreen>;
}
function MapArt({ distance }) { return <div className="map-art"><i className="map-street street-a" /><i className="map-street street-b" /><i className="map-blue-route" /><span className="map-pin pin-a">●</span><span className="map-pin pin-b">●</span><b className="distance-bubble">{distance}</b></div>; }
