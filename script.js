/* River Region Drone Works: minimal JS (no build step) */

// ---------------------------------------------------------------------------
// FORM WIRING
// Set FORM_ENDPOINT to your Formspree URL (e.g. "https://formspree.io/f/abcdwxyz")
// to POST submissions as JSON. Leave it "" to use the mailto fallback below.
// For Netlify Forms, deploy to Netlify, set FORM_ENDPOINT = "/" (posts to the same site),
// and the data-netlify attributes in index.html do the rest.
// ---------------------------------------------------------------------------
// "/" uses Netlify Forms (urlencoded POST). For a local file or a non-Netlify host,
// this stays empty and the mailto fallback is used. Set a Formspree URL to override.
const FALLBACK_EMAIL = "hello@riverregiondroneworks.com"; // PLACEHOLDER: replace with the real address
function formEndpoint() {
  if (typeof location === "undefined") return "";
  const host = location.hostname;
  if (host.endsWith(".netlify.app") || host.endsWith(".netlify.com")) return "/";
  return "";
}
const FORM_ENDPOINT = formEndpoint();

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// "Request a quote" links preselect the service
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const sel = document.getElementById("service-select");
    const want = link.dataset.service.replace(/&amp;/g, "&");
    [...sel.options].forEach(o => { if (o.value.replace(/&amp;/g, "&") === want) sel.value = o.value; });
  });
});

// Quote form
const form = document.getElementById("quote-form");
const statusEl = document.getElementById("form-status");

function setStatus(msg, isErr) {
  statusEl.textContent = msg;
  statusEl.classList.toggle("err", !!isErr);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  setStatus("");
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });
  if (!ok) { setStatus("Please fill in the highlighted fields.", true); return; }

  const data = Object.fromEntries(new FormData(form).entries());
  if (data["bot-field"]) return; // honeypot

  if (FORM_ENDPOINT) {
    try {
      // Netlify Forms does not accept JSON. Send urlencoded FormData, including form-name and the honeypot.
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      setStatus("Thanks! We received your request and will reply soon.");
    } catch (err) {
      setStatus("Something went wrong sending your request. Please email us directly.", true);
    }
    return;
  }

  // No endpoint configured yet: open the visitor's email app with the request pre-filled.
  const body = [
    `Name: ${data.name}`, `Company: ${data.company || ""}`, `Email: ${data.email}`,
    `Phone: ${data.phone || ""}`, `Service: ${data.service}`, `Location: ${data.location}`,
    `Timeline: ${data.timeline}`, "", data.details || ""
  ].join("\n");
  window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent("Quote request: " + data.service)}&body=${encodeURIComponent(body)}`;
  setStatus("Your email app should open with the request pre-filled. (Form is not connected to a service yet.)");
});
