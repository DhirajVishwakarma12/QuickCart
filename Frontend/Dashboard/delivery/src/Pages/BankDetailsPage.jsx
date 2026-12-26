import { useState } from "react";
import { Landmark } from "lucide-react";
import PhoneScreen, { PrimaryButton } from "../components/common/PhoneScreen";
import "../styles/DeliveryPages.css";

export default function BankDetailsPage() {
  const [saved, setSaved] = useState(false);
  return <PhoneScreen title="Bank Details" className="bank-details-screen" backTo="/profile">
    <div className="bank-intro"><Landmark size={24} /><span>Secure account for your delivery payouts</span></div>
    <label className="mini-label">Account holder name<input autoComplete="name" placeholder="Name as on bank account" /></label>
    <label className="mini-label">Account number<input inputMode="numeric" autoComplete="off" placeholder="Enter account number" /></label>
    <label className="mini-label">Confirm account number<input inputMode="numeric" autoComplete="off" placeholder="Re-enter account number" /></label>
    <label className="mini-label">IFSC code<input autoCapitalize="characters" placeholder="e.g. SBIN0001234" /></label>
    <label className="mini-label">Bank name<input placeholder="Enter bank name" /></label>
    <PrimaryButton onClick={() => setSaved(true)}>{saved ? "Bank Details Saved" : "Save Bank Details"}</PrimaryButton>
    {saved && <p className="screen-copy compact" role="status">Your bank details have been saved.</p>}
  </PhoneScreen>;
}
