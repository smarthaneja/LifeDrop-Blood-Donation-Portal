import { Link } from "react-router-dom";
export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="LifeDrop home">
      <span className="logo-drop" aria-hidden="true"></span>
      <span className="logo-text">LifeDrop</span>
      <span className="badge">PORTAL</span>
    </Link>
  );
}
