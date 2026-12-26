import { useState } from "react";
import { ChevronRight, CircleHelp, FileText, Headphones } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function SupportPage() {
  const [notice, setNotice] = useState("");
  return <PhoneScreen title="Need Help?" className="support-screen" backTo="/home">
    <div className="support-hero"><Headphones size={34} /><b>We’re here to help</b><span>Our support team is available 24/7</span></div>
    <PrimaryButton onClick={() => setNotice("Support will contact you shortly.")}>Contact Support</PrimaryButton>
    {notice && <p className="screen-copy compact" role="status">{notice}</p>}
    <h4 className="support-section-title">Help &amp; information</h4>
    <button className="mini-setting setting-button" onClick={() => setNotice("Browse common delivery and payment questions.")}><CircleHelp size={18} />FAQs<ChevronRight size={18} /></button>
    <button className="mini-setting setting-button" onClick={() => setNotice("Complaint form is ready for your details.")}><FileText size={18} />Raise a Complaint<ChevronRight size={18} /></button>
  </PhoneScreen>;
}
