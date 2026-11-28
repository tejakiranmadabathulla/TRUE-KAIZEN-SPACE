import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import { CLIENTS } from "../data/clients.js";

export default function WorkPage() {
  return (
    <PageShell active="clients">
      <section className="section page-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Clients</span>
            <h1>
              Brands that move <span className="accent">with us.</span>
            </h1>
            <p>
              Real TRUE KAIZEN SPACE clients. Each name here is a partner who has approved being listed.
            </p>
          </div>

          <div className="work-list">
            {CLIENTS.map((client) => (
              <article className="work-feature" key={client.id}>
                {client.url ? (
                  <a
                    className={client.tone === "light" ? "work-feature-logo light" : "work-feature-logo"}
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${client.name} on Instagram`}
                  >
                    <img src={client.logo} alt={client.name} width={280} height={280} />
                  </a>
                ) : (
                  <div className={client.tone === "light" ? "work-feature-logo light" : "work-feature-logo"}>
                    <img src={client.logo} alt={client.name} width={280} height={280} />
                  </div>
                )}
                <div>
                  <span className="eyebrow">Client</span>
                  <h2>{client.name}</h2>
                  <p>{client.name} is a TRUE KAIZEN SPACE client.</p>
                  {client.url ? (
                    <a className="btn btn-red" href={client.url} target="_blank" rel="noopener noreferrer">
                      View on Instagram <ArrowRight size={18} />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <div className="page-cta-row">
            <Link to="/#contact" className="btn btn-red">
              Talk to us <ArrowRight size={18} />
            </Link>
            <Link to="/reels" className="btn btn-ghost">
              Watch the reels
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
