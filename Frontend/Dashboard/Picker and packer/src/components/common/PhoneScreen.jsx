import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import cartLogo from "../../assets/quickcart-cart-logo.png";

export default function PhoneScreen({ title, children, dark = false, backTo, backState, className = "", backOutside = false, hideBrand = false }) {
  const navigate = useNavigate();
  const goBack = () => backTo ? navigate(backTo, backState ? { state: backState } : undefined) : navigate(-1);
  return <main className="phone-page"><section className={`screen single-screen ${dark ? "screen-dark" : ""} ${className}`}>
    {!hideBrand && !backOutside && <div className="screen-brand"><button className="screen-back" aria-label="Go back" onClick={goBack}><ArrowLeft size={20} strokeWidth={2.2} /></button><button className="screen-home-brand" onClick={() => navigate("/home")}><img src={cartLogo} alt="" /><b>Quick<span>Cart</span></b></button></div>}
    {!hideBrand && backOutside && <div className="screen-brand screen-brand-no-back"><button className="screen-home-brand" onClick={() => navigate("/home")}><img src={cartLogo} alt="" /><b>Quick<span>Cart</span></b></button></div>}
    {title && <h3>{title}</h3>}
    {children}
  </section></main>;
}

export function PrimaryButton({ children, to, onClick, type = "button" }) {
  const navigate = useNavigate();
  return <button className="screen-primary" type={type} onClick={onClick || (to ? () => navigate(to) : undefined)}>{children}</button>;
}
