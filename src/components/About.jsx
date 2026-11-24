import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

const MOVES = [
  {
    piece: "♚",
    rank: "King",
    title: "Intentional strategy",
    text: "Every channel, message and budget choice is a deliberate move — never noise for noise’s sake.",
  },
  {
    piece: "♞",
    rank: "Knight",
    title: "Creative leaps",
    text: "Unexpected angles that still serve the plan — the same storytelling instinct that drives Studios.",
  },
  {
    piece: "♜",
    rank: "Rook",
    title: "Steady presence",
    text: "Consistent brand rhythm online — calendars, creative and community that compound over time.",
  },
  {
    piece: "♛",
    rank: "Queen",
    title: "Full-board growth",
    text: "Strategy, content, ads and conversion working together — one system, many squares.",
  },
];

const MILESTONES = [
  {
    mark: "01",
    title: "The philosophy",
    text: "Kaizen — continuous improvement — became the standard for how we create and how we grow.",
  },
  {
    mark: "02",
    title: "Studios",
    text: "TRUE KAIZEN STUDIOS refined cinematic storytelling: precision, rhythm and emotion in every cut.",
  },
  {
    mark: "03",
    title: "SPACE",
    text: "TRUE KAIZEN SPACE carries that craft into digital marketing — attention into measurable growth.",
  },
];

export default function About() {
  return (
    <section className="section alt about-section" id="about">
      <div className="about-board" aria-hidden="true" />
      <div className="container">
        <div className="about-stage">
          <div className="about-copy">
            <span className="eyebrow">About</span>
            <h2>
              Your growth.
              <br />
              <span className="accent">Our precision.</span>
            </h2>

            <blockquote className="about-quote">
              <Quote size={22} strokeWidth={2.2} aria-hidden="true" />
              <p>
                <span className="accent">&ldquo;Kaizen&rdquo;</span> means continuous improvement.
                We don&apos;t just run campaigns — we refine every move until attention becomes
                measurable growth.
              </p>
            </blockquote>

            <p className="about-lead">
              Welcome to <strong>TRUE KAIZEN SPACE</strong> — the digital marketing and business
              growth division of the TRUE KAIZEN organization. Born from the same philosophy that
              built <strong>TRUE KAIZEN STUDIOS</strong>, we blend creative thinking with strategic
              play: like a king on the board, every move is intentional.
            </p>

            <ul className="about-checks">
              <li>Strategy before tactics — channels follow goals</li>
              <li>Creative with purpose — work that looks sharp and performs</li>
              <li>Honesty first — clear pricing, transparent reporting</li>
              <li>Always improving — test, learn, optimize every cycle</li>
            </ul>

            <div className="about-actions">
              <a href="#contact" className="btn btn-red">
                Let&apos;s grow together <ArrowRight size={18} />
              </a>
              <a
                href="https://truekaizen.org"
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Studios
              </a>
            </div>
          </div>

          <aside className="about-visual" aria-label="How we play">
            <div className="about-plate">
              <span className="about-plate-tag">On the board</span>
              <p className="about-plate-line">
                Sister to Studios.
                <br />
                Built for brands ready to move.
              </p>
              <div className="about-plate-meta">
                <span>SPACE</span>
                <span aria-hidden="true">◆</span>
                <span>Digital growth</span>
              </div>
            </div>

            <ol className="about-timeline">
              {MILESTONES.map((m) => (
                <li key={m.mark}>
                  <span className="about-tl-mark">{m.mark}</span>
                  <div>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <div className="about-moves">
          <div className="about-moves-head">
            <span className="eyebrow">How we show up</span>
            <h3>
              Four pieces. One <span className="accent">kaizen</span> game.
            </h3>
          </div>
          <div className="moves-grid">
            {MOVES.map((m) => (
              <article className="move" key={m.rank}>
                <span className="move-piece" aria-hidden="true">
                  {m.piece}
                </span>
                <span className="move-rank">{m.rank}</span>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="about-org">
          <p>
            Part of the <strong>TRUE KAIZEN</strong> organization — alongside{" "}
            <a href="https://truekaizen.org" target="_blank" rel="noopener noreferrer">
              TRUE KAIZEN STUDIOS
            </a>{" "}
            for cinematic production &amp; visual storytelling.
          </p>
          <Link to="/services" className="about-org-link">
            Explore our services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
