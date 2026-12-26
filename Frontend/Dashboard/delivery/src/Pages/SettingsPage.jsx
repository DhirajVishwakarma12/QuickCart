import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronRight, CircleHelp, Languages, LogOut, Moon } from "lucide-react";
import PhoneScreen from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function SettingsPage() {
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  const navigate = useNavigate();
  return <PhoneScreen title="Settings" backTo="/profile"><div className="mini-setting"><Bell size={14} />Notifications<button className={`tiny-switch ${notify ? "on" : ""}`} onClick={() => setNotify(!notify)} /></div><div className="mini-setting"><Moon size={14} />Dark Mode<button className={`tiny-switch ${dark ? "on" : ""}`} onClick={() => setDark(!dark)} /></div><button className="mini-setting setting-button" onClick={() => setNotify(!notify)}><Languages size={14} />Language <span className="setting-value">English</span><ChevronRight size={14} /></button><button className="mini-setting setting-button" onClick={() => navigate("/support")}><CircleHelp size={14} />About QuickCart<ChevronRight size={14} /></button><button className="mini-setting setting-button red" onClick={() => navigate("/login")}><LogOut size={14} />Logout</button></PhoneScreen>;
}
