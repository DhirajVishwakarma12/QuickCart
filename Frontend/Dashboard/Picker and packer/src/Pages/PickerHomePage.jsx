import { useEffect, useState } from "react";
import { Bell, Bike, Check, ChevronRight, Clock3, PackageCheck, Wallet } from "lucide-react";
import { useNavigate } from "react-router-dom";
import deliveryJourney from "../assets/QuickCart Delivery Partner Journey.png";
import cartLogo from "../assets/quickcart-cart-logo.png";
import orderHuntImage from "../assets/PickerPacker Order Hunt Animation.gif";
import pickerImage from "../assets/picker-packer-hero-worker.jpg";
import packingImage from "../assets/picker-packer-hero-packing.jpg";
import "../styles/DeliveryPages.css";

const pickerSlides = [
  { image: orderHuntImage, alt: "Picker partner checking an order on a handheld device", title: "Find the right items", copy: "Your next order is ready to pick." },
  { image: pickerImage, alt: "PickerPacker team member in a warehouse", title: "Pick with confidence", copy: "Every item, checked and ready." },
  { image: packingImage, alt: "PickerPacker team member scanning and packing a box", title: "Pack with care", copy: "Great orders start with you." },
];

export default function PickerHomePage() {
  const [online, setOnline] = useState(false);
  const [activePickerSlide, setActivePickerSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePickerSlide((current) => (current + 1) % pickerSlides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="delivery-home">
      <div className="delivery-home__shell">
        <header className="delivery-header">
          <a className="delivery-brand" href="/home" aria-label="QuickCart home">
            <img src={cartLogo} alt="" />
            <span>Quick<b>Cart</b></span>
          </a>
          <button className="delivery-notifications" type="button" aria-label="Notifications">
            <Bell size={20} />
            <i aria-hidden="true" />
          </button>
        </header>

        <section className="delivery-greeting" aria-labelledby="delivery-greeting-title">
          <div>
            <p className="delivery-eyebrow">DELIVERY PARTNER</p>
            <h1 id="delivery-greeting-title">Good morning, Rohan <span aria-hidden="true">👋</span></h1>
            <p className="delivery-greeting__sub">Ready to make someone’s day?</p>
          </div>
          <div className="delivery-avatar" aria-label="Rohan">R</div>
        </section>

        <button className={`delivery-online ${online ? "is-online" : ""}`} type="button" aria-pressed={online} onClick={() => setOnline((value) => !value)}>
          <span className="delivery-online__icon">{online ? <Check size={20} /> : <Bike size={20} />}</span>
          <span className="delivery-online__copy"><b>{online ? "You’re online" : "You’re offline"}</b><small>{online ? "We’ll let you know when an order comes in" : "Go online when you’re ready to deliver"}</small></span>
          <span className="delivery-toggle" aria-hidden="true"><i /></span>
        </button>

        <section className="delivery-stats" aria-label="Today’s delivery summary">
          <article className="delivery-stat delivery-stat--earnings">
            <span className="delivery-stat__icon"><Wallet size={20} /></span>
            <p>Today’s earnings</p><strong>₹520</strong><small><span>↑ 12%</span> from yesterday</small>
          </article>
          <article className="delivery-stat delivery-stat--orders">
            <span className="delivery-stat__icon"><PackageCheck size={20} /></span>
            <p>Deliveries today</p><strong>8</strong><small><Clock3 size={13} /> Keep it going!</small>
          </article>
        </section>

        <section className="picker-carousel" aria-label="PickerPacker highlights">
          <div className="picker-carousel__heading"><span>YOUR PICKERPACKER COMMUNITY</span><b>Pick. Pack. Grow.</b></div>
          <div className="picker-carousel__window">
            <div className="picker-carousel__track" style={{ transform: `translateX(-${activePickerSlide * 100}%)` }}>
              {pickerSlides.map((slide) => (
                <article className="picker-carousel__slide" key={slide.title}>
                  <img src={slide.image} alt={slide.alt} />
                  <div className="picker-carousel__caption"><b>{slide.title}</b><span>{slide.copy}</span></div>
                </article>
              ))}
            </div>
          </div>
          <div className="picker-carousel__dots" aria-label="Choose a PickerPacker highlight">
            {pickerSlides.map((slide, index) => <button key={slide.title} type="button" aria-label={`Show ${slide.title}`} aria-current={activePickerSlide === index ? "true" : undefined} onClick={() => setActivePickerSlide(index)} />)}
          </div>
        </section>

        <section className="delivery-journey" aria-label="QuickCart delivery partner journey">
          <img src={deliveryJourney} alt="QuickCart delivery partner journey: ride to pickup, follow the route, hand over the order, and earn" />
        </section>

        <button className="delivery-orders-link" type="button" onClick={() => navigate("/pages")}>
          <span><b>Your delivery journey</b><small>Pick up, deliver, and grow with QuickCart</small></span>
          <ChevronRight size={20} />
        </button>

        <nav className="delivery-bottom-nav" aria-label="Main navigation">
          <button className="active" type="button" aria-current="page"><Bike size={20} /><span>Home</span></button>
          <button type="button" onClick={() => navigate("/pages")}><PackageCheck size={20} /><span>Deliveries</span></button>
          <button type="button" onClick={() => navigate("/pages")}><Wallet size={20} /><span>Earnings</span></button>
        </nav>
      </div>
    </main>
  );
}
