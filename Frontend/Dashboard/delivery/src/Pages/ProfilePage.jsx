import { Bike, ChevronRight, FileText, Settings, UserRound, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

export default function ProfilePage() {
  const navigate = useNavigate();
  const rows = [[UserRound, "Personal Details"], [Bike, "Vehicle Details"], [Wallet, "Bank Account"], [FileText, "Documents"]];
  return <PhoneScreen title="Profile" backTo="/home"><button className="profile-settings" aria-label="Settings" onClick={() => navigate("/settings")}><Settings size={17} /></button><div className="profile-mini"><span>R</span><b>Rohan Sharma</b><small>+91 98765 43210</small></div>{rows.map(([Icon, label]) => <button className="mini-setting setting-button" key={label} onClick={() => label === "Vehicle Details" ? navigate("/vehicle") : navigate("/settings")}><Icon size={14} />{label}<ChevronRight size={14} /></button>)}<BottomBar active="Profile" /></PhoneScreen>;
}
