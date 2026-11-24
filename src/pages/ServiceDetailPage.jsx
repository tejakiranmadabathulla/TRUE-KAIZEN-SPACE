import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import { getService, SERVICES } from "../data/services.js";

export default function ServiceDetailPage() {
  const { id } = useParams();
  const service = getService(id);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const idx = SERVICES.findIndex((s) => s.id === service.id);
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];

  return (
    <PageShell active="services">
      <section className="section page-section">
        <div className="container service-detail">
          <Link to="/services" className="back-link">
            <ArrowLeft size={16} /> All services
          </Link>

          <div className="section-head" style={{ textAlign: "left", margin: "1.5rem 0 2.5rem", maxWidth: "720px" }}>
            <span className="eyebrow">Service</span>
            <h1>{service.title}</h1>
            <p>{service.summary}</p>
          </div>

          <ul className="service-points">
            {service.points.map((p) => (
              <li key={p}>
                <Check size={18} strokeWidth={2.4} />
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="page-cta-row" style={{ justifyContent: "flex-start" }}>
            <Link to="/#proposal" className="btn btn-red">
              Get a proposal <ArrowRight size={18} />
            </Link>
            <Link to="/#contact" className="btn btn-ghost">
              Contact us
            </Link>
          </div>

          <nav className="service-pager" aria-label="Other services">
            <Link to={`/services/${prev.id}`}>
              <span>Previous</span>
              <strong>{prev.title}</strong>
            </Link>
            <Link to={`/services/${next.id}`}>
              <span>Next</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </div>
      </section>
    </PageShell>
  );
}
