import { Link } from "react-router-dom";
import { publicUrl } from "../lib/publicUrl.js";
import Footer from "./Footer.jsx";
import FloatingActions from "./FloatingActions.jsx";
import "../styles/sections.css";
import "../styles/hero.css";

export default function PageShell({ children, active = "services" }) {
  return (
    <>
      <header className="page-top">
        <div className="page-top-inner">
          <Link to="/" className="brand" aria-label="TRUE KAIZEN SPACE home">
            <span className="brand-mark" aria-hidden="true">
              <img src={publicUrl("/brand-logo.png?v=2")} alt="" width={723} height={411} />
            </span>
            <span className="brand-text">
              <strong>TRUE KAIZEN</strong>
              <small>Space</small>
            </span>
          </Link>
          <nav className="top-nav" aria-label="Primary">
            <Link to="/">Home</Link>
            <Link to="/#about">About</Link>
            <Link to="/services" className={active === "services" ? "active" : undefined}>
              Services
            </Link>
            <Link to="/work" className={active === "work" ? "active" : undefined}>
              Our Work
            </Link>
            <Link to="/reels" className={active === "reels" ? "active" : undefined}>
              Reels
            </Link>
            <Link to="/#case-studies">Clients</Link>
            <Link to="/#contact">Contact</Link>
            <Link to="/#proposal" className="btn btn-red nav-cta">
              Get a Proposal
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </>
  );
}
