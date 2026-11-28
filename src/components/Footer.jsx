import { Link } from "react-router-dom";
import { EMAIL, FEATURED_SERVICE_IDS, getService, WHATSAPP } from "../data/services.js";
import { publicUrl } from "../lib/publicUrl.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link to="/" className="brand" aria-label="TRUE KAIZEN SPACE home">
              <span className="brand-mark" aria-hidden="true">
                <img src={publicUrl("/brand-logo.png?v=2")} alt="" width={723} height={411} />
              </span>
              <span className="brand-text">
                <strong>TRUE KAIZEN</strong>
                <small>Space</small>
              </span>
            </Link>
            <p>Digital marketing &amp; business growth — every move intentional.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {FEATURED_SERVICE_IDS.map((id) => {
                const s = getService(id);
                return (
                  <li key={id}>
                    <Link to={`/services/${id}`}>{s.title}</Link>
                  </li>
                );
              })}
              <li>
                <Link to="/services">View all 12 →</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/#about">About</Link></li>
              <li><Link to="/work">Our Work</Link></li>
              <li><Link to="/reels">Reels</Link></li>
              <li><Link to="/#case-studies">Clients</Link></li>
              <li><Link to="/#contact">Contact</Link></li>
              <li><Link to="/#proposal">Get a Proposal</Link></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="https://truekaizen.org" target="_blank" rel="noopener noreferrer">
                  TRUE KAIZEN STUDIOS
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {year} TRUE KAIZEN SPACE</span>
          <span>Part of the TRUE KAIZEN Organization</span>
        </div>
      </div>
    </footer>
  );
}
