import { Link } from "react-router-dom";
import cartLogo from "../assets/quickcart-cart-logo.png";
import "../styles/DeliveryPages.css";

const pages = [
  ["/welcome", "1. Onboarding"], ["/register", "2. Registration"], ["/verify-otp", "3. OTP Verification"], ["/kyc", "4. KYC Verification"], ["/vehicle", "5. Vehicle Details"],
  ["/verification-status", "6. Verification Status"], ["/login", "7. Login"], ["/home", "8. Home"], ["/order-requests", "9. Order Requests"],
  ["/order-details", "10. Order Details"], ["/pickup-navigation", "11. Pickup Navigation"], ["/pickup-confirmation", "12. Pickup Confirmation"],
  ["/customer-navigation", "13. Customer Navigation"], ["/delivery-confirmation", "14. Delivery Confirmation"], ["/orders", "15. My Orders"],
  ["/earnings", "16. Earnings"], ["/payouts", "17. Payouts"], ["/profile", "18. Profile"], ["/support", "19. Help & Support"], ["/settings", "20. Settings"],
];

export default function DeliveryPages() {
  return <main className="flow-gallery"><header className="gallery-header"><img src={cartLogo} alt="" /><div><h1>QuickCart Delivery Partner</h1><p>Deliver · Earn · Grow</p></div><span>Choose a screen</span></header><nav className="page-index">{pages.map(([path, label]) => <Link to={path} key={path}>{label}</Link>)}</nav></main>;
}
