import { useState } from "react";
import { ChevronRight, CircleHelp, FileText, Headphones } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function SupportPage() {
  const [notice, setNotice] = useState("");
  return <PhoneScreen title="Need Help?" backTo="/home"><Headphones className="headset-mini" size={39} /><p className="screen-copy">Our support team is here 24×7</p><PrimaryButton onClick={() => setNotice("Support will contact you shortly.")}>Contact Support</PrimaryButton>{notice && <p className="screen-copy compact">{notice}</p>}<button className="mini-setting setting-button" onClick={() => setNotice("Browse common delivery and payment questions.")}><CircleHelp size={14} />FAQs<ChevronRight size={14} /></button><button className="mini-setting setting-button" onClick={() => setNotice("Complaint form is ready for your details.")}><FileText size={14} />Raise a Complaint<ChevronRight size={14} /></button></PhoneScreen>;
}
