import { useEffect } from "react";
import Button from "../components/Button.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Logout() {
  const { clearLogin } = useApp(); // useContext
  // useEffect: make sure the demo login state is cleared when this page opens.
  useEffect(() => { clearLogin(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="page container">
      <div className="card logout-card">
        <div className="icon-box big" aria-hidden="true">👋</div>
        <h1>You have been logged out.</h1>
        <p>Thank you for using LifeDrop.</p>
        <div className="btn-row center"><Button to="/">Return Home</Button><Button to="/login" variant="outline">Sign In Again</Button></div>
      </div>
    </section>
  );
}
