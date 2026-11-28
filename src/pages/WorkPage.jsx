import { Link } from "react-router-dom";
import { ArrowRight, Layers } from "lucide-react";
import PageShell from "../components/PageShell.jsx";
import ReelGrid from "../components/ReelGrid.jsx";
import { CLIENTS } from "../data/clients.js";
import { REELS } from "../data/reels.js";

const WORK = CLIENTS.filter((c) => c.url);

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
              Every project we publish is real and approved. Selected TRUE KAIZEN SPACE partners
              are listed here as they green-light sharing.
            </p>
          </div>

          <ReelGrid reels={REELS} />
          <div className="page-cta-row">
            <Link to="/reels" className="btn btn-ghost">
              Open the reels page <ArrowRight size={18} />
            </Link>
          </div>

          <div className="work-list">
            {WORK.map((client) => (
              <article className="work-feature" key={client.id}>
                <a
                  className={client.tone === "light" ? "work-feature-logo light" : "work-feature-logo"}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${client.name} on Instagram`}
                >
                  <img src={client.logo} alt={client.name} width={280} height={280} />
                </a>
                <div>
                  <span className="eyebrow">Client</span>
                  <h2>{client.name}</h2>
                  <p>
                    {client.name} is a TRUE KAIZEN SPACE client. See the brand on Instagram.
                  </p>
                  <a className="btn btn-red" href={client.url} target="_blank" rel="noopener noreferrer">
                    View on Instagram <ArrowRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="empty" style={{ marginTop: "2.5rem" }}>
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
