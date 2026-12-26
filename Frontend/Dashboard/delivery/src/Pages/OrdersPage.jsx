import { useState } from "react";
import PhoneScreen from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import { useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function OrdersPage() {
  const [tab, setTab] = useState("Active");
  const navigate = useNavigate();
  const orders = [["🍎", "Order #QC1027", "₹180 • 1.2 km", "On the Way"], ["🥬", "Order #QC1026", "₹120 • 3.5 km", "Delivered"]];
  return <PhoneScreen title="My Orders" backTo="/home"><div className="mini-tabs">{["Active", "Completed", "Cancelled"].map((item) => <button className={tab === item ? "active" : ""} onClick={() => setTab(item)} key={item}>{item}</button>)}</div>{orders.map(([icon, label, info, status]) => <button className="mini-history history-button" key={label} onClick={() => navigate("/order-details")}><span>{icon}</span><div><b>{label}</b><small>{info}</small></div><em>{status}</em></button>)}<BottomBar active="Orders" /></PhoneScreen>;
}
