import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Mail, Phone, Globe } from "lucide-react";
import { EMAIL, SERVICES, WHATSAPP } from "../data/services.js";
import { openWhatsAppEnquiry } from "../lib/whatsappForm.js";

export default function Contact() {
  const { hash } = useLocation();
  const [tab, setTab] = useState(hash === "#proposal" ? "proposal" : "message");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (hash === "#proposal") setTab("proposal");
    else if (hash === "#contact") setTab("message");
  }, [hash]);

  function onMessage(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.botcheck?.checked) return;
    openWhatsAppEnquiry("TRUE KAIZEN SPACE – Contact", new FormData(form));
    setStatus("Opening WhatsApp to send your enquiry…");
  }

  function onProposal(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (form.botcheck?.checked) return;
    openWhatsAppEnquiry("TRUE KAIZEN SPACE – Proposal Request", new FormData(form));
    setStatus("Opening WhatsApp to send your proposal request…");
  }

  return (
    <section className="section alt" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Contact</span>
          <h2>
            Let&apos;s <span className="accent">talk</span> growth.
          </h2>
          <p>Send a message or request a tailored proposal — both land with us on WhatsApp.</p>
        </div>

        <div className="form-wrap">
          <div className="form-side">
            <p>Have a question or a project in mind? We&apos;ll respond as soon as possible.</p>
            <ul className="info-list">
              <li>
                <a href={`mailto:${EMAIL}`}>
                  <Mail size={18} /> {EMAIL}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer">
                  <Phone size={18} /> +91 89856 14357
                </a>
              </li>
              <li>
                <span>
                  <Globe size={18} /> truekaizen.org
                </span>
              </li>
            </ul>
          </div>

          <div className="contact-panel">
            <div className="contact-tabs" role="tablist" aria-label="Contact options">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "message"}
                className={tab === "message" ? "active" : undefined}
                onClick={() => {
                  setTab("message");
                  setStatus("");
                }}
              >
                Send a message
              </button>
              <button
                type="button"
                role="tab"
                id="proposal"
                aria-selected={tab === "proposal"}
                className={tab === "proposal" ? "active" : undefined}
                onClick={() => {
                  setTab("proposal");
                  setStatus("");
                }}
              >
                Get a proposal
              </button>
            </div>

            {tab === "message" ? (
              <form className="panel contact-form" onSubmit={onMessage} noValidate>
                <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="row">
                  <label>
                    Full name
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input type="email" name="email" required autoComplete="email" />
                  </label>
                </div>
                <div className="row">
                  <label>
                    Phone / WhatsApp
                    <input type="tel" name="phone" required autoComplete="tel" />
                  </label>
                  <label>
                    Business name
                    <input name="business" autoComplete="organization" />
                  </label>
                </div>
                <label>
                  Interested in
                  <select name="service">
                    <option value="">Select a service (optional)</option>
                    {SERVICES.map((s) => (
                      <option key={s.id}>{s.title}</option>
                    ))}
                    <option>Not sure yet</option>
                  </select>
                </label>
                <label>
                  Message
                  <textarea name="message" required />
                </label>
                <button type="submit" className="btn btn-red">
                  Send Enquiry
                </button>
                <p className="form-status" role="status" aria-live="polite">
                  {status}
                </p>
              </form>
            ) : (
              <form className="panel contact-form" onSubmit={onProposal} noValidate>
                <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="row">
                  <label>
                    Full name
                    <input name="name" required autoComplete="name" />
                  </label>
                  <label>
                    Email
                    <input type="email" name="email" required autoComplete="email" />
                  </label>
                </div>
                <div className="row">
                  <label>
                    Phone / WhatsApp
                    <input type="tel" name="phone" required autoComplete="tel" />
                  </label>
                  <label>
                    Business name
                    <input name="business" autoComplete="organization" />
                  </label>
                </div>
                <div className="row">
                  <label>
                    Website / social
                    <input type="url" name="website" placeholder="https://" />
                  </label>
                  <label>
                    Industry
                    <input name="industry" placeholder="e.g. Restaurant, Clinic" />
                  </label>
                </div>

                <fieldset style={{ border: "none" }}>
                  <legend style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "0.6rem" }}>
                    Services you&apos;re interested in
                  </legend>
                  <div className="pills">
                    {SERVICES.map((s) => (
                      <label key={s.id}>
                        <input type="checkbox" name="services" value={s.title} />
                        <span>{s.title}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="row">
                  <label>
                    Monthly budget (approx.)
                    <select name="budget" required>
                      <option value="">Select…</option>
                      <option>Under ₹25,000</option>
                      <option>₹25,000 – ₹50,000</option>
                      <option>₹50,000 – ₹1,00,000</option>
                      <option>₹1,00,000+</option>
                      <option>Not sure yet</option>
                    </select>
                  </label>
                  <label>
                    Timeline
                    <select name="timeline" required>
                      <option value="">Select…</option>
                      <option>Immediately</option>
                      <option>Within 1 month</option>
                      <option>1–3 months</option>
                      <option>Just exploring</option>
                    </select>
                  </label>
                </div>

                <label>
                  Primary goal
                  <select name="goal" required>
                    <option value="">Select…</option>
                    <option>More leads / enquiries</option>
                    <option>More online sales</option>
                    <option>Brand awareness</option>
                    <option>New website / rebrand</option>
                    <option>Other</option>
                  </select>
                </label>

                <label>
                  Tell us about your business and goals
                  <textarea name="message" required />
                </label>
                <button type="submit" className="btn btn-red">
                  Request Proposal
                </button>
                <p className="form-status" role="status" aria-live="polite">
                  {status}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
