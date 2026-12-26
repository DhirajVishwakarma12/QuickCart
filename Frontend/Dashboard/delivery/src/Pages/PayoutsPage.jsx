import { useState } from "react";
import { Wallet } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

const rupee = "\u20B9";

export default function PayoutsPage() {
  const [requested, setRequested] = useState(false);
  return <PhoneScreen title="Payouts" backOutside hideBrand className="payouts-screen"><div className="balance-mini"><Wallet size={25} /><span><small>Available Balance</small><b>{rupee}2,860</b></span></div><PrimaryButton onClick={() => setRequested(true)}>{requested ? "Payout Requested" : "Request Payout"}</PrimaryButton>{requested && <p className="screen-copy compact">Your payout request is being processed.</p>}<h4>Payout History</h4><div className="earning-row"><span>Dec 22, 2026</span><b className="green-text">+{rupee}1,200</b></div><div className="earning-row"><span>Dec 15, 2026</span><b className="green-text">+{rupee}1,000</b></div><BottomBar active="Payouts" /></PhoneScreen>;
}
