import { Bike, ChevronRight, FileText, Settings, UserRound, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PhoneScreen from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";

export default function ProfilePage() {
  const navigate = useNavigate();
  const personal = JSON.parse(localStorage.getItem("quickcart-profile") || "{}");
  const vehicle = JSON.parse(localStorage.getItem("quickcart-vehicle") || "{}");
  const profileName = personal.fullName || "Rohan Sharma";
  const rows = [[UserRound, "Personal Details", "/settings"], [Bike, "Vehicle Details", "/vehicle"], [Wallet, "Bank Account", "/bank-details"], [FileText, "Documents", "/kyc"]];
  return <PhoneScreen title="Profile" backOutside hideBrand className="profile-screen"><button className="profile-settings" aria-label="Settings" onClick={() => navigate("/settings")}><Settings size={18} /></button><div className="profile-mini"><span>{profileName.slice(0, 1).toUpperCase()}</span><b>{profileName}</b><small>Delivery Partner</small><small>{personal.phone || "Phone number not added"}</small></div><div className="profile-menu">{rows.map(([Icon, label, path]) => <button className="mini-setting setting-button" key={label} onClick={() => navigate(path)}><Icon size={17} />{label}<ChevronRight size={17} /></button>)}</div><BottomBar active="Profile" /></PhoneScreen>;
}
