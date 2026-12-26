import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

export default function EarningsPage() {
  const [period, setPeriod] = useState("Today");
  const navigate = useNavigate();
  return <PhoneScreen title="Earnings" backTo="/home"><div className="earning-hero"><small>Total Earnings</small><b>₹12,580</b><span>▂▅▇</span></div><div className="mini-tabs">{["Today", "Week", "Month"].map((item) => <button className={period === item ? "active" : ""} onClick={() => setPeriod(item)} key={item}>{item}</button>)}</div><div className="earning-row"><span>Deliveries</span><b>32</b></div><div className="earning-row"><span>Incentives</span><b className="green-text">+₹500</b></div><div className="earning-row"><span>Total</span><b>₹1,820</b></div><PrimaryButton onClick={() => navigate("/payouts")}>View Details</PrimaryButton><BottomBar active="Earnings" /></PhoneScreen>;
}
