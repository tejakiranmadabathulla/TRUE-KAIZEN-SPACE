import { Link } from "react-router-dom";
import { Target, Share2, LineChart, ArrowRight } from "lucide-react";
import { FEATURED_SERVICE_IDS, getService } from "../data/services.js";

const ICONS = {
  strategy: Target,
  social: Share2,
  performance: LineChart,
};

const FEATURED = FEATURED_SERVICE_IDS.map((id) => ({
  ...getService(id),
  icon: ICONS[id],
}));

const STEPS = [
  { n: "01", title: "Discover", text: "We learn your business, audience and goals." },
  { n: "02", title: "Strategize", text: "We define channels, messaging and KPIs." },
  { n: "03", title: "Create & Launch", text: "We build the assets and go live." },
  { n: "04", title: "Measure & Grow", text: "We report transparently and optimize." },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Services</span>
          <h2>
            Three ways we <span className="accent">grow</span> your business.
          </h2>
          <p>Strategy, presence and performance — the core moves on the home board. All twelve live on their own pages.</p>
        </div>

        <div className="grid-3" style={{ marginBottom: "2rem" }}>
          {FEATURED.map(({ id, title, blurb, icon: Icon }) => (
            <Link to={`/services/${id}`} className="card card-link" key={id}>
              <div className="ico">
                <Icon size={20} strokeWidth={2.2} />
              </div>
              <h3>{title}</h3>
              <p>{blurb}</p>
              <span className="card-cta">
                Learn more <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>

        <div className="page-cta-row" style={{ marginBottom: "3.5rem" }}>
          <Link to="/services" className="btn btn-ghost">
            View all 12 services <ArrowRight size={18} />
          </Link>
        </div>

        <div className="section-head" style={{ marginBottom: "1.5rem" }}>
          <span className="eyebrow">How We Work</span>
          <h2>
            From opening move to <span className="accent">checkmate.</span>
          </h2>
        </div>
        <div className="process">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <span className="n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
