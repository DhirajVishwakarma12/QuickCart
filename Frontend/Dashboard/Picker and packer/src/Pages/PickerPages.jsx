import { Link } from "react-router-dom";
import "../styles/PickerHome.css";

const screens = [
  ["/welcome", "1. Welcome"],
  ["/register", "2. Registration"],
  ["/verify-otp", "3. Phone verification"],
  ["/login", "4. Login"],
  ["/home", "5. PickerPacker home"],
];

export default function PickerPages() {
  return (
    <main className="picker-home picker-pages">
      <header className="picker-home__header"><Link to="/welcome" className="picker-home__brand">Picker<span>Packer</span></Link><Link to="/home" className="picker-home__screens">Home</Link></header>
      <section className="picker-home__content"><span className="picker-home__eyebrow">APP FLOW</span><h1>PickerPacker screens</h1><p>Choose a screen to preview the current flow.</p><nav className="picker-pages__list">{screens.map(([path, title]) => <Link key={path} to={path}>{title}<span>Open →</span></Link>)}</nav></section>
    </main>
  );
}
