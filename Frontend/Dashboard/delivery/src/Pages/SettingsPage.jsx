import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronRight, CircleHelp, Languages, LogOut, Moon } from "lucide-react";
import PhoneScreen from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function SettingsPage() {
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(() => localStorage.getItem("quickcart-theme") === "dark");
  const navigate = useNavigate();
  const personal = JSON.parse(localStorage.getItem("quickcart-profile") || "{}");
  const vehicle = JSON.parse(localStorage.getItem("quickcart-vehicle") || "{}");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("quickcart-theme", dark ? "dark" : "light");
  }, [dark]);
  return <PhoneScreen title="Settings" className="settings-screen" backTo="/profile"><section className="profile-details"><h4>Personal Information</h4>{personal.fullName && <div><small>Full name</small><b>{personal.fullName}</b></div>}{personal.phone && <div><small>Phone number</small><b>{personal.phone}</b></div>}{personal.email && <div><small>Email</small><b>{personal.email}</b></div>}{personal.city && <div><small>City</small><b>{personal.city}</b></div>}{!personal.fullName && !personal.phone && !personal.email && !personal.city && <p className="profile-empty">No saved personal information yet.</p>}</section>{(vehicle.type || vehicle.registration || vehicle.model || vehicle.color || vehicle.licence) && <section className="profile-details"><h4>Vehicle Details</h4>{[["Vehicle type", vehicle.type], ["Registration number", vehicle.registration], ["Make and model", vehicle.model], ["Color", vehicle.color], ["Driving licence", vehicle.licence]].filter(([, value]) => value).map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</section>}<div className="mini-setting"><Bell size={18} />Notifications<button aria-label="Toggle notifications" aria-pressed={notify} className={`tiny-switch ${notify ? "on" : ""}`} onClick={() => setNotify(!notify)} /></div><div className="mini-setting"><Moon size={18} />Dark Mode<button aria-label="Toggle dark mode" aria-pressed={dark} className={`tiny-switch ${dark ? "on" : ""}`} onClick={() => setDark(!dark)} /></div><button className="mini-setting setting-button" onClick={() => setNotify(!notify)}><Languages size={18} />Language <span className="setting-value">English</span><ChevronRight size={18} /></button><button className="mini-setting setting-button" onClick={() => navigate("/support")}><CircleHelp size={18} />About QuickCart<ChevronRight size={18} /></button><button className="mini-setting setting-button red" onClick={() => navigate("/login")}><LogOut size={18} />Logout</button></PhoneScreen>;
}
