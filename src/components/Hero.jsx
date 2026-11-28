import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import ServiceTicker from "./ServiceTicker.jsx";
import { publicUrl } from "../lib/publicUrl.js";
import "../styles/hero.css";

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".hero-photo img", { scale: 1.1, opacity: 0.5, duration: 1.5, ease: "power2.out" });
      gsap.to(".hero-photo img", {
        scale: 1.05,
        duration: 16,
        ease: "none",
        repeat: -1,
        yoyo: true,
        delay: 1.5,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });
      tl.from(".site-top", { opacity: 0, y: -16, duration: 0.55 })
        .from(".hero-brand-up", { opacity: 0, y: 14, duration: 0.55 }, "-=0.2")
        .from(".hs-left", { opacity: 0, x: -70, duration: 0.85 }, "-=0.15")
        .from(".hs-right", { opacity: 0, x: 70, duration: 0.85 }, "-=0.75")
        .from(".hero-lower", { opacity: 0, y: 22, duration: 0.6 }, "-=0.2");
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero hero-ref" id="home" ref={root}>
      <div className="hero-photo" aria-hidden="true">
        <img
          src={publicUrl("/hero-reference.jpg")}
          alt=""
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
        />
      </div>

      <div className="fx-layer" aria-hidden="true">
        <div className="fx-vignette" />
        <div className="fx-glow" />
        <div className="fx-beam" />
        <div className="fx-beam fx-beam-2" />
        <span className="fx-dust d1" />
        <span className="fx-dust d2" />
        <span className="fx-dust d3" />
        <span className="fx-dust d4" />
        <span className="fx-dust d5" />
        <div className="fx-scan" />
      </div>

      <div className="hero-content">
        <header className="site-top">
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
            <a href="#home" className="active">Home</a>
            <a href="#about">About</a>
            <Link to="/services">Services</Link>
            <Link to="/work">Our Work</Link>
            <Link to="/reels">Reels</Link>
            <a href="#case-studies">Clients</a>
            <a href="#contact">Contact</a>
            <a href="#proposal" className="btn btn-red nav-cta">Get a Proposal</a>
          </nav>
        </header>

        <div className="hero-center">
          <h1 className="hero-brand-up">TRUE KAIZEN SPACE</h1>

          <div className="hero-split" aria-hidden="true">
            <span className="hs-word hs-left">GROWTH</span>
            <span className="hs-spacer" aria-hidden="true" />
            <span className="hs-word hs-right">MATTERS</span>
          </div>
        </div>

        <div className="hero-lower">
          <p className="hero-lead">
            Like a king on the board, every move is intentional. We blend creative thinking with
            strategic play to build powerful digital identities and turn attention into measurable
            growth.
          </p>
          <div className="hero-cta-bottom">
            <a href="#contact" className="btn btn-red">
              Let&apos;s Grow Together <ArrowRight size={18} />
            </a>
            <Link to="/services" className="btn btn-ghost">
              Services
            </Link>
          </div>
        </div>

        <ServiceTicker />
      </div>
    </section>
  );
}
