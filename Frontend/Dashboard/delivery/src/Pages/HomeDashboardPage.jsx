import { useEffect, useState } from "react";
import { Bell, CircleCheck, Package, Wallet, WifiOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import PhoneScreen from "../components/common/PhoneScreen";
import BottomBar from "../components/common/BottomBar";
import "../styles/DeliveryPages.css";
import ridingImage from "../assets/delivery-riding.jpg";
import navigationImage from "../assets/delivery-navigation.jpg";
import handoffImage from "../assets/delivery-handoff.jpg";
import earningsImage from "../assets/delivery-earnings.jpg";
import findingOrdersImage from "../assets/Finding Nearby Orders Animation.gif";

const demoIncomingOrder = { id: "QC1025" };

const deliverySlides = [
  { image: ridingImage, alt: "QuickCart delivery partner riding to a delivery" },
  { image: navigationImage, alt: "Delivery partner checking the pickup route on a phone" },
  { image: handoffImage, alt: "QuickCart delivery partner handing an order to a customer" },
  { image: earningsImage, alt: "Delivery completed with partner earnings shown" },
];

export default function HomeDashboardPage() {
  const [online, setOnline] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % deliverySlides.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const dismissedOrderId = location.state?.dismissedOrderId;
    if (!online || !demoIncomingOrder || dismissedOrderId === demoIncomingOrder.id) return undefined;

    const timer = window.setTimeout(() => {
      navigate("/order-requests", { state: { order: demoIncomingOrder } });
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [location.state, navigate, online]);

  return (
    <PhoneScreen backOutside className="home-dashboard">
      <div className="home-mini">
        <span className="mini-avatar" aria-hidden="true">R</span>
        <div><b>Hi, Rohan!</b><small>{online ? "Go Online to receive orders" : "You're offline"}</small></div>
        <button className="header-icon" aria-label="Notifications" disabled={!online} onClick={() => navigate("/order-requests", { state: { order: demoIncomingOrder } })}><Bell size={20} /></button>
      </div>

      <button className={`online-mini ${online ? "is-online" : "is-offline"}`} onClick={() => setOnline(!online)} aria-pressed={online}>
        <CircleCheck size={27} className="online-check" />
        <span>{online ? "Go Online" : "You're offline"}</span>
        <span className="online-switch" aria-hidden="true"><i /></span>
      </button>

      <div id="search-order">
        {online ? (
          <img src={findingOrdersImage} alt="Finding nearby orders. Stay online to receive the best delivery opportunities." loading="eager" decoding="async" fetchPriority="high" />
        ) : (
          <div className="offline-search-state" role="status">
            <WifiOff size={32} aria-hidden="true" />
            <b>You're offline</b>
            <span>Go online to find nearby orders.</span>
          </div>
        )}
      </div>

      <div className="mini-metrics">
        <button onClick={() => navigate("/earnings")}><Wallet className="metric-icon earnings-icon" size={36} /><small>Today's Earnings</small><b>₹520</b></button>
        <button onClick={() => navigate("/orders")}><Package className="metric-icon orders-icon" size={36} /><small>Total Orders</small><b>8</b></button>
      </div>

      <div className="mini-banner delivery-carousel" role="region" aria-label="QuickCart delivery highlights">
        <div className="delivery-carousel-track" style={{ transform: `translateX(-${activeSlide * 25}%)` }}>
          {deliverySlides.map((slide, index) => <div className="delivery-carousel-slide" key={slide.image}><img src={slide.image} alt={slide.alt} loading="eager" decoding="async" fetchPriority={index === 0 ? "high" : "auto"} /></div>)}
        </div>
        <div className="delivery-carousel-dots" aria-label="Choose a delivery highlight">
          {deliverySlides.map((slide, index) => <button key={slide.image} type="button" aria-label={`Show highlight ${index + 1}`} aria-current={activeSlide === index ? "true" : undefined} onClick={() => setActiveSlide(index)} />)}
        </div>
      </div>
      <BottomBar active="Home" />
    </PhoneScreen>
  );
}
