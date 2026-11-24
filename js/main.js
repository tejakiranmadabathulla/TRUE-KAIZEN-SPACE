(() => {
  const cfg = window.TK_CONFIG || {};

  // Header state + mobile menu
  const header = document.querySelector(".header");
  const onScroll = () => header && header.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }));
  }

  // Reveal on scroll
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });

  // Spotlight on cards
  document.querySelectorAll("[data-spot]").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Year
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Forms: Web3Forms when configured, otherwise WhatsApp hand-off (never silently drops)
  document.querySelectorAll("form[data-tk-form]").forEach(form => {
    const status = form.querySelector(".form-status");
    const btn = form.querySelector("button[type=submit]");
    const set = (msg, cls) => { status.textContent = msg; status.className = "form-status " + (cls || ""); };

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const data = new FormData(form);
      if (data.get("botcheck")) return; // honeypot

      const keyReady = cfg.WEB3FORMS_KEY && !cfg.WEB3FORMS_KEY.startsWith("REPLACE");
      if (!keyReady) {
        const lines = [`New enquiry – ${form.dataset.tkForm}`];
        for (const [k, v] of data.entries()) if (v && !["botcheck", "subject", "from_name"].includes(k)) lines.push(`${k}: ${v}`);
        window.open(`https://wa.me/${cfg.WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
        set("Opening WhatsApp to send your enquiry…", "ok");
        return;
      }

      data.append("access_key", cfg.WEB3FORMS_KEY);
      btn.disabled = true; set("Sending…");
      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
        const json = await res.json();
        if (json.success) { form.reset(); set("Thank you — we'll be in touch shortly.", "ok"); }
        else throw new Error(json.message);
      } catch (err) {
        set("Something went wrong. Please try WhatsApp instead.", "err");
      } finally { btn.disabled = false; }
    });
  });
})();
