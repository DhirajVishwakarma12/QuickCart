import { useEffect, useState } from "react";
import { MapPin, Package } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/DeliveryPages.css";

export default function OrderRequestPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const order = location.state?.order || { id: "QC1025", itemCount: 3, distance: "2.8 km", earnings: "\u20B9160" };
  const [timeLeft, setTimeLeft] = useState(45);
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (status !== "pending" || timeLeft <= 0) return undefined;
    const timer = window.setInterval(() => setTimeLeft((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [status, timeLeft]);

  const formattedTime = `00:${String(timeLeft).padStart(2, "0")}`;
  const visibleStatus = status === "pending" && timeLeft === 0 ? "expired" : status;
  const ringCircumference = 2 * Math.PI * 45;
  const ringOffset = ringCircumference * (1 - timeLeft / 45);
  const respond = (nextStatus) => {
    if (status === "pending" && timeLeft > 0) setStatus(nextStatus);
  };

  return (
    <main className="order-request-page">
      <div className="order-request-phone">
        <section className="order-request-top" aria-labelledby="order-request-title">
          <header className="order-card-header">
            <span className="live-indicator" aria-hidden="true" />
            <span>New Order</span>
            <span className="request-label">REQUEST</span>
          </header>

          <div className="order-request-intro">
            <div className="timer-section" aria-live="polite">
              <div className={`timer-circle ${timeLeft <= 10 ? "timer-warning" : ""}`} role="timer" aria-label={`${timeLeft} seconds remaining`}>
                <svg className="timer-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle className="timer-ring-track" cx="50" cy="50" r="45" />
                  <circle className="timer-ring-progress" cx="50" cy="50" r="45" strokeDasharray={ringCircumference} strokeDashoffset={ringOffset} />
                </svg>
                <span className="timer-count" key={timeLeft}>{formattedTime}</span>
              </div>
              <p>Time remaining to accept</p>
            </div>
            <div className="order-info">
              <h1 id="order-request-title">New Order Request</h1>
              <p className="order-id">Order #{order.id}</p>
            </div>
          </div>
        </section>

        <section className="order-request-card details-upword-card" aria-label="Order details and response">
          <div className="order-details">
            <div className="detail-box">
              <span className="detail-icon item-icon"><Package size={20} aria-hidden="true" /></span>
              <div><strong>{order.itemCount ?? 3} Items</strong><span>Order items</span></div>
            </div>
            <div className="detail-box">
              <span className="detail-icon distance-icon"><MapPin size={20} aria-hidden="true" /></span>
              <div><strong>{order.distance ?? "2.8 km"}</strong><span>Pickup distance</span></div>
            </div>
          </div>

          <div className="earnings-section">
            <span>Estimated Earnings</span>
            <h2>{order.earnings ?? "\u20B9160"}</h2>
            <small>For this delivery</small>
          </div>

          {visibleStatus === "pending" ? (
            <div className="order-actions">
              <button className="reject-btn" onClick={() => respond("rejected")}>Reject</button>
              <button className="accept-btn" onClick={() => respond("accepted")}>Accept Order</button>
            </div>
          ) : (
            <div className={`order-status ${visibleStatus}`} role="status">
              <span>{visibleStatus === "accepted" ? "\u2713 Order Accepted" : visibleStatus === "rejected" ? "Order Rejected" : "Request Expired"}</span>
              {visibleStatus === "accepted" ? (
                <button onClick={() => navigate("/order-details", { state: { order } })}>View Order</button>
              ) : (
                <button onClick={() => navigate("/home", { state: { dismissedOrderId: order.id } })}>Back to Home</button>
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
