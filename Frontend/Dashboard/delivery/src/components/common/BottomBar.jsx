import { CreditCard, Home, Package, UserRound, Wallet } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function BottomBar({ active }) {
  const items = [[Home, "Home"], [Package, "Orders"], [Wallet, "Earnings"], [CreditCard, "Payouts"], [UserRound, "Profile"]];
  return <nav className="bottom-mini">{items.map(([Icon, label]) => <NavLink className={({ isActive }) => isActive || active === label ? "active" : ""} to={`/${label.toLowerCase()}`} key={label}><Icon size={13} /><small>{label}</small></NavLink>)}</nav>;
}
