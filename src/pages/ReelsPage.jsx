import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import ReelGrid from "../components/ReelGrid.jsx";
import { REELS } from "../data/reels.js";

export default function ReelsPage() {
  return (
    <PageShell active="reels">
      <section className="section page-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Reels</span>
            <h1>
              Every <span className="accent">reel.</span>
            </h1>
            <p>
              Films from the TRUE KAIZEN SPACE board. They play on their own. Tap one to hear it.
            </p>
          </div>
          <ReelGrid reels={REELS} />
          <div className="page-cta-row">
            <Link to="/work" className="btn btn-red">
              View client work <ArrowRight size={18} />
            </Link>
            <Link to="/#contact" className="btn btn-ghost">
              Request examples
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
