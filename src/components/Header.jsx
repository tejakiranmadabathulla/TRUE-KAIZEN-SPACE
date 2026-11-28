import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { publicUrl } from "../lib/publicUrl.js";
import "../styles/header.css";

const LINKS = [
  { href: "#home", label: "Home", active: true },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Our Work" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container">
        <a href="#home" className="brand" aria-label="TRUE KAIZEN ORGANIZATIONS home">
          <span className="brand-mark" aria-hidden="true">
            <img src={publicUrl("/brand-logo.png?v=2")} alt="" width={723} height={411} />
          </span>
          <span className="brand-text">
            <strong>TRUE KAIZEN</strong>
            <small>Organizations</small>
          </span>
        </a>

        <nav className={`nav${open ? " open" : ""}`} aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={l.active ? "active" : undefined}
              aria-current={l.active ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="#proposal" className="btn btn-red" onClick={() => setOpen(false)}>
            Get a Proposal
          </a>
        </nav>

        <button
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
