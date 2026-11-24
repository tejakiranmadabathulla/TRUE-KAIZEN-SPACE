import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";

/** Compact home teaser — full portfolio lives on /work */
export default function Work() {
  return (
    <section className="section alt" id="work">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Work</span>
          <h2>
            Selected <span className="accent">projects.</span>
          </h2>
          <p>Real, verified TRUE KAIZEN SPACE work — never invented portfolios.</p>
        </div>
        <div className="empty">
          <Layers size={36} color="#f01e35" />
          <h3>See the full board.</h3>
          <p>
            Client projects live on a dedicated page. We only publish what partners approve —
            and we&apos;re happy to walk you through relevant examples on a call.
          </p>
          <div className="page-cta-row">
            <Link to="/work" className="btn btn-red">
              View client work <ArrowRight size={18} />
            </Link>
            <Link to="/#contact" className="btn btn-ghost">
              Request examples
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
