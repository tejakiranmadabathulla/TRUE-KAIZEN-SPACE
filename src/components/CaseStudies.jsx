import { Link } from "react-router-dom";
import { CLIENTS } from "../data/clients.js";

export default function CaseStudies() {
  const hasLogos = CLIENTS.length > 0;

  return (
    <section className="section alt" id="clients">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Clients</span>
          <h2>
            Clients make moves <span className="accent">with us.</span>
          </h2>
          <p>
            Real partnerships. Real strategy. We grow alongside the brands that choose TRUE KAIZEN SPACE —
            logos appear here only with client approval.
          </p>
        </div>

        {hasLogos ? (
          <ul className="logo-wall logo-wall-filled" aria-label="Client logos">
            {CLIENTS.map((c) => {
              const className = c.tone === "light" ? "logo-cell light" : "logo-cell";
              const inner = (
                <>
                  <img src={c.logo} alt={c.name} loading="lazy" width={220} height={220} />
                  <span className="logo-name">{c.name}</span>
                </>
              );
              return (
                <li key={c.id}>
                  {c.url ? (
                    <a
                      className={className}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.name} on Instagram`}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={className}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="logo-wall logo-wall-empty" aria-label="Client logo spaces">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i} className="logo-cell logo-placeholder">
                <span>Logo soon</span>
              </li>
            ))}
          </ul>
        )}

        <div className="page-cta-row" style={{ marginTop: "2rem" }}>
          <Link to="/clients" className="btn btn-red">
            Meet our clients
          </Link>
        </div>
      </div>
    </section>
  );
}
