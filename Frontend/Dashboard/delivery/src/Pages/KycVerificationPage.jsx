import { useState } from "react";
import { CreditCard, ShieldCheck } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function KycVerificationPage() {
  const [chosen, setChosen] = useState({});
  const docs = [["Aadhaar", "Front & Back"], ["PAN", "Card"], ["Driving", "License"]];
  return <PhoneScreen title="Upload KYC Documents" backTo="/verify-otp" className="kyc-screen" backOutside><p className="screen-copy compact">(Aadhaar, PAN, Driving License)</p><div className="kyc-mini">{docs.map(([name, detail]) => <label key={name}><CreditCard size={20} /><b>{chosen[name] ? "Added" : name}</b><small>{chosen[name] || detail}</small><input type="file" onChange={(event) => setChosen((current) => ({ ...current, [name]: event.target.files?.[0]?.name || "Added" }))} /></label>)}</div><PrimaryButton to="/vehicle">Upload &amp; Continue</PrimaryButton><p className="secure"><ShieldCheck size={13} /> Your data is secure</p></PhoneScreen>;
}
