import { MapPin } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

const items = [["🍎", "Apple", "1 kg", "₹80"], ["🥛", "Milk", "1 Ltr", "₹40"], ["🥖", "Bread", "1 Pack", "₹40"]];
export default function OrderDetailsPage() {
  const navigate = useNavigate();
  return <PhoneScreen title="Order Details" backTo="/order-requests"><div className="mini-order-head"><b>Order #QC1025</b><em>Picked Up</em></div>{items.map(([emoji, item, size, price]) => <div className="mini-item" key={item}><span>{emoji}</span><div><b>{item}</b><small>{size}</small></div><strong>{price}</strong></div>)}<div className="mini-address"><MapPin size={15} /><span><b>Customer Address</b><small>456 Park View, Mumbai, MH - 400001</small></span></div><PrimaryButton onClick={() => navigate("/pickup-navigation")}>Navigate to Pickup</PrimaryButton></PhoneScreen>;
}
