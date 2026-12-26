import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneScreen from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

const orders = [
  { icon: "\u{1F34E}", label: "Order #QC1027", info: "\u20B9180 \u2022 1.2 km", status: "On the Way", tab: "Active" },
  { icon: "\u{1F96C}", label: "Order #QC1026", info: "\u20B9120 \u2022 3.5 km", status: "Delivered", tab: "Completed" },
];

export default function OrdersPage() {
  const [tab, setTab] = useState("Active");
  const navigate = useNavigate();
  const visibleOrders = orders.filter((order) => order.tab === tab);

  return (
    <PhoneScreen title="My Orders" backOutside hideBrand className="orders-screen">
      <div className="mini-tabs" role="tablist" aria-label="Order status">
        {["Active", "Completed", "Cancelled"].map((item) => (
          <button role="tab" aria-selected={tab === item} className={tab === item ? "active" : ""} onClick={() => setTab(item)} key={item}>{item}</button>
        ))}
      </div>
      <div className="orders-list">
        {visibleOrders.length ? visibleOrders.map((order) => (
          <button className="mini-history history-button" key={order.label} onClick={() => navigate("/order-details")}>
            <span aria-hidden="true">{order.icon}</span>
            <div><b>{order.label}</b><small>{order.info}</small></div>
            <em>{order.status}</em>
          </button>
        )) : <p className="orders-empty">No {tab.toLowerCase()} orders yet.</p>}
      </div>
      <BottomBar active="Orders" />
    </PhoneScreen>
  );
}
