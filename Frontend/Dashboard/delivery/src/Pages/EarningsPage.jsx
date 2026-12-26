import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

const rupee = "\u20B9";
const earningsByPeriod = {
  Today: { total: "1,820", deliveries: 32, incentives: 500 },
  Week: { total: "7,240", deliveries: 124, incentives: 1_240 },
  Month: { total: "12,580", deliveries: 208, incentives: 2_080 },
};

export default function EarningsPage() {
  const [period, setPeriod] = useState("Today");
  const navigate = useNavigate();
  const earnings = earningsByPeriod[period];

  return (
    <PhoneScreen title="Earnings" backOutside hideBrand className="earnings-screen">
      <div className="earning-hero">
        <small>{period} Earnings</small>
        <b>{rupee}{earnings.total}</b>
        <span className="earning-chart" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
      </div>
      <div className="mini-tabs">
        {["Today", "Week", "Month"].map((item) => (
          <button className={period === item ? "active" : ""} onClick={() => setPeriod(item)} key={item}>{item}</button>
        ))}
      </div>
      <div className="earning-row"><span>Deliveries</span><b>{earnings.deliveries}</b></div>
      <div className="earning-row"><span>Incentives</span><b className="green-text">+{rupee}{earnings.incentives.toLocaleString("en-IN")}</b></div>
      <div className="earning-row"><span>Total</span><b>{rupee}{earnings.total}</b></div>
      <PrimaryButton onClick={() => navigate("/payouts")}>View Details</PrimaryButton>
      <BottomBar active="Earnings" />
    </PhoneScreen>
  );
}
