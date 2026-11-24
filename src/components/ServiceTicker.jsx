import { SERVICES } from "../data/services.js";

export default function ServiceTicker() {
  const names = SERVICES.map((s) => s.title);
  const items = [...names, ...names];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((s, i) => (
          <span key={`${s}-${i}`}>{s}</span>
        ))}
      </div>
    </div>
  );
}
