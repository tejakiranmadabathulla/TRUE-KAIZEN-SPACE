import { WHATSAPP } from "../data/services.js";

/** Build a WhatsApp deep-link from a form so enquiries are never lost. */
export function openWhatsAppEnquiry(formName, formData) {
  const lines = [`New enquiry – ${formName}`];
  for (const [k, v] of formData.entries()) {
    if (!v || ["botcheck"].includes(k)) continue;
    if (k === "services") {
      // collect multi-checkbox later
      continue;
    }
    lines.push(`${k}: ${v}`);
  }
  const services = formData.getAll("services");
  if (services.length) lines.push(`services: ${services.join(", ")}`);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
}
