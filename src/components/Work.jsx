import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ReelGrid from "./ReelGrid.jsx";
import { FEATURED_REELS } from "../data/reels.js";

/** Home selected projects — five reels here, the full set lives on /reels */
export default function Work() {
  return (
    <section className="section alt" id="work">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Work</span>
          <h2>
            Selected <span className="accent">projects.</span>
          </h2>
          <p>Reels play on mute. Tap a film to hear it.</p>
        </div>
        <ReelGrid reels={FEATURED_REELS} />
        <div className="page-cta-row" style={{ marginTop: "2rem" }}>
          <Link to="/reels" className="btn btn-red">
            More reels <ArrowRight size={18} />
          </Link>
          <Link to="/work" className="btn btn-ghost">
            View client work
          </Link>
        </div>
      </div>
    </section>
  );
}
