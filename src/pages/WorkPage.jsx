import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import PageShell from "../components/PageShell.jsx";

export default function WorkPage() {
  return (
    <PageShell active="work">
      <section className="section page-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Work</span>
            <h1>
              Client work &amp; <span className="accent">case studies.</span>
            </h1>
            <p>
              Every project we publish is real and approved. This page is where selected TRUE KAIZEN SPACE
              work will live as partners green-light sharing.
            </p>
          </div>

          <div className="empty">
            <Layers size={36} color="#f01e35" />
            <h3>Portfolio is being curated.</h3>
            <p>
              New projects will appear here soon. Meanwhile, we&apos;re happy to walk you through
              relevant examples on a call.
            </p>
            <div className="page-cta-row">
              <Link to="/#contact" className="btn btn-red">
                Request examples <ArrowRight size={18} />
              </Link>
              <Link to="/#proposal" className="btn btn-ghost">
                Get a proposal
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
