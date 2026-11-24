import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import { SERVICES } from "../data/services.js";

export default function ServicesPage() {
  return (
    <PageShell active="services">
      <section className="section page-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">All Services</span>
            <h1>
              Twelve moves. One <span className="accent">growth</span> system.
            </h1>
            <p>
              Every service under TRUE KAIZEN SPACE — pick a move, or talk to us about the full board.
            </p>
          </div>

          <div className="grid-3 services-all">
            {SERVICES.map((s) => (
              <Link key={s.id} to={`/services/${s.id}`} className="card card-link">
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
                <span className="card-cta">
                  Learn more <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>

          <div className="page-cta-row">
            <Link to="/#proposal" className="btn btn-red">
              Get a proposal <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
