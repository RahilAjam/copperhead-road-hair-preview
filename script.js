"use strict";

const salon = window.SALON;
const site = document.querySelector("#site");
const clean = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]
));
const tel = "tel:" + salon.phone.replace(/[^+\d]/g, "");
const mobileTel = "tel:" + salon.mobile.replace(/[^+\d]/g, "");
const mail = "mailto:" + salon.email;
const whatsappNumber = (salon.whatsapp || "").replace(/\D/g, "");
const enquiryFor = (message) => whatsappNumber
  ? "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message)
  : mail + "?body=" + encodeURIComponent(message);
const enquiry = enquiryFor(salon.enquiryMessage);
const enquiryLabel = whatsappNumber ? salon.contactBar.whatsapp : salon.contactBar.email;
const arrow = '<span class="arrow" aria-hidden="true">↗</span>';
const wordmark = `<a class="wordmark" href="#top" aria-label="${clean(salon.name)}" translate="no">
  <img class="brand-mark" src="${clean(salon.logo)}" width="80" height="80" alt="">
  <span class="brand-type"><span>${clean(salon.wordmark)}</span><small>${clean(salon.wordmarkDetail)}</small></span>
</a>`;

document.title = `${salon.name} | Hair salon in ${salon.townShort}`;
document.querySelector('link[rel="icon"]').href = salon.logo;
document.querySelector('meta[name="description"]').content = salon.heroDescription;

const features = [
  { headline: salon.heroHeadline, description: salon.heroDescription, image: salon.heroImage, mobileImage: salon.heroMobileImage, thumbnail: salon.heroThumbnail, label: "Request an appointment", href: enquiry },
  ...salon.heroFeatures
];

site.innerHTML = `
<header class="header" id="top">
  <div class="shell header-inner">
    ${wordmark}
    <nav aria-label="Main navigation">
      <a href="#services">Services</a><a href="#looks">Hairstyles</a><a href="#team">Our team</a><a href="#visit">Find us</a>
    </nav>
    <a class="header-book" href="${clean(enquiry)}" aria-label="Book a visit"><span>Book<span class="book-detail"> a visit</span></span> ${arrow}</a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="compact-nav" aria-expanded="false"><span></span><span></span></button>
    <nav class="compact-nav" id="compact-nav" aria-label="Mobile navigation" hidden>
      <a href="#looks">The lookbook</a><a href="#services">Salon services</a><a href="#team">Our team</a><a href="#reviews">Client reviews</a><a href="#visit">Hours &amp; directions</a>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
  <section class="hero" aria-label="${clean(salon.name)}">
    <div class="hero-visual" aria-hidden="true">
      ${features.map((feature, i) => `<div class="hero-layer${i ? "" : " is-current"}">
        <picture>
          ${feature.mobileImage ? `<source media="(max-width: 619px) and (orientation: portrait)" srcset="${clean(feature.mobileImage)}">` : ""}
          <img src="${clean(feature.image)}" alt="" width="1536" height="864" fetchpriority="${i ? "low" : "high"}">
        </picture>
      </div>`).join("")}
    </div>
    <div class="hero-content shell">
      <h1 class="visually-hidden">${clean(salon.name)}</h1>
      <div class="hero-stack">
        ${features.map((feature, i) => `<div class="hero-feature${i ? "" : " is-current"}"${i ? " inert" : ""}>
          <h2 class="feature-title">${clean(feature.headline[0])}<br><em>${clean(feature.headline[1])}</em></h2>
          <p class="hero-description">${clean(feature.description)}</p>
          <div class="hero-actions">
            <a class="button" href="${clean(feature.href)}">${clean(feature.label)} ${arrow}</a>
            ${feature.href === "#looks" ? "" : '<a class="text-link" href="#looks">Explore the lookbook</a>'}
          </div>
        </div>`).join("")}
      </div>
    </div>
    <div class="shell hero-control-row">
      <div class="hero-controls" role="group" aria-label="Featured looks"${features.length < 2 ? " hidden" : ""}>
        <button class="hero-playback" type="button" aria-label="${clean(salon.heroPlayback.pause)}"><span aria-hidden="true"></span></button>
        <button type="button" data-step="-1" aria-label="Previous feature">←</button>
        <div class="hero-previews">
          ${features.map((feature, i) => `<button class="hero-preview" type="button" data-slide="${i}" aria-label="Show ${clean(feature.headline.join(" "))}" aria-current="${i === 0}">
            <img src="${clean(feature.thumbnail || feature.image)}" alt="" width="64" height="48">
          </button>`).join("")}
        </div>
        <span class="hero-count visually-hidden">1 / ${salon.heroFeatures.length + 1}</span>
        <button type="button" data-step="1" aria-label="Next feature">→</button>
      </div>
    </div>
  </section>
  <div class="salon-strip">
    <div class="shell salon-strip-inner">
      <a href="${clean(salon.directions)}">${clean(salon.address[0])} ${arrow}</a>
      <a href="${tel}">${clean(salon.localPhone)}</a>
    </div>
  </div>
  <section class="looks" id="looks" aria-labelledby="looks-title">
    <div class="shell">
      <div class="looks-heading">
        <h2 id="looks-title">The lookbook</h2>
        <p>Explore a cut up close and bring it to your consultation. Images are illustrative.</p>
      </div>
      <div class="looks-grid">
        ${salon.looks.map((look, i) => `<figure class="look">
          <button class="look-image" type="button" data-look="${i}" aria-label="Explore ${clean(look.name)}" aria-haspopup="dialog">
          <img src="${clean(look.image)}" alt="${clean(look.alt)}" width="640" height="800" loading="lazy" decoding="async">
          <span class="expand-mark" aria-hidden="true">↗</span></button>
          <figcaption><h3>${clean(look.name)}</h3><p>${clean(look.description)}</p></figcaption>
        </figure>`).join("")}
      </div>
    </div>
  </section>
  <section class="services" id="services" aria-labelledby="services-title">
    <div class="shell section services-inner">
    <div class="services-intro">
      <h2 id="services-title">Salon services</h2>
      <a class="text-link" href="${clean(enquiry)}">Enquire about a service ${arrow}</a>
    </div>
    <div class="service-list">
      ${salon.services.map((service, i) => `<details class="service"${i === 0 ? " open" : ""}>
        <summary>${clean(service.name)}<span class="disclosure" aria-hidden="true"></span></summary>
        <div class="service-body"><p>${clean(service.description)}</p>
        <a class="text-link" aria-label="Enquire about ${clean(service.name)}" href="${clean(enquiryFor(`Hi ${salon.name}, I’d like to ask about ${service.name.toLowerCase()}. Could you let me know your availability and pricing?`))}">Ask about this service ${arrow}</a></div>
      </details>`).join("")}
      <p class="product-note">${clean(salon.productNote)}</p>
    </div>
    </div>
  </section>
  <section class="shell team-section" id="team" aria-labelledby="team-title">
    <div class="team-intro">
      <img src="${clean(salon.team.image)}" alt="${clean(salon.team.imageAlt)}" width="640" height="800" loading="lazy" decoding="async">
      <div class="team-copy">
        <h2 id="team-title">${clean(salon.team.title)}</h2>
        <p>${clean(salon.team.description)}</p>
        <a class="text-link" href="${clean(salon.team.profile)}">${clean(salon.team.profileLabel)} ${arrow}</a>
      </div>
    </div>
    <div class="stylist-grid">
      ${salon.team.stylists.map(({ name, photo }, i) => {
        const message = salon.team.enquiryMessage.replace("{salon}", salon.name).replace("{stylist}", name);
        return `<article class="stylist-card" aria-labelledby="stylist-${i}">
          <div class="stylist-avatar" aria-hidden="true">
            <span>${clean(name.trim().charAt(0))}</span>
            ${photo ? `<img src="${clean(photo)}" alt="" width="320" height="320" loading="lazy" decoding="async">` : ""}
          </div>
          <h3 id="stylist-${i}">${clean(name)}</h3>
          <a class="text-link" href="${clean(enquiryFor(message))}" aria-labelledby="stylist-enquiry-${i} stylist-${i}"><span id="stylist-enquiry-${i}">${clean(salon.team.enquiryLabel)}</span> ${arrow}</a>
        </article>`;
      }).join("")}
    </div>
  </section>
  <section class="reviews shell section" id="reviews" aria-labelledby="reviews-title">
    <h2 id="reviews-title">What clients say</h2>
    <div class="review-grid">
      ${salon.reviews.map((review) => `<figure class="review">
        <blockquote><p>“${clean(review.excerpt)}”</p></blockquote>
        <figcaption>${clean(review.author)} · <a href="${clean(salon.reviewSource.url)}">${clean(salon.reviewSource.name)}</a></figcaption>
      </figure>`).join("")}
    </div>
    <div class="review-links">
      <a class="text-link" href="${clean(salon.googleProfile)}">Reviews on Google Maps ${arrow}</a>
      <a class="text-link" href="${clean(salon.facebookReviews)}">Recommendations on Facebook ${arrow}</a>
    </div>
  </section>
  <section class="visit" id="visit" aria-labelledby="visit-title">
    <div class="shell visit-inner">
      <h2 id="visit-title">${clean(salon.visit.title)} <em>${clean(salon.townShort)}.</em></h2>
      <div class="visit-grid">
        <section class="visit-block salon-hours" aria-labelledby="hours-title">
          <h3 id="hours-title">${clean(salon.visit.hours)}</h3>
          <dl>${salon.hours.map(([days, time]) => `<div><dt>${clean(days)}</dt><dd>${clean(time)}</dd></div>`).join("")}</dl>
          <p>${clean(salon.hoursNote)}</p>
        </section>
        <section class="visit-block salon-address" aria-labelledby="address-title">
          <h3 id="address-title">${clean(salon.visit.address)}</h3>
          <address>${salon.address.map(clean).join("<br>")}</address>
          <a class="text-link" href="${clean(salon.directions)}">${clean(salon.visit.directions)} ${arrow}</a>
        </section>
        <section class="visit-block salon-contact" aria-labelledby="contact-title">
          <h3 id="contact-title">${clean(salon.visit.contact)}</h3>
          <p>${clean(salon.visit.contactNote)}</p>
          <dl class="contact-list">
            <div><dt>${clean(salon.visit.phone)}</dt><dd><a href="${tel}">${clean(salon.localPhone)}</a></dd></div>
            <div><dt>${clean(salon.visit.mobile)}</dt><dd><a href="${mobileTel}">${clean(salon.localMobile)}</a></dd></div>
            <div><dt>${clean(salon.visit.email)}</dt><dd><a href="${clean(mail)}">${clean(salon.email)}</a></dd></div>
          </dl>
          ${whatsappNumber ? `<a class="button" href="${clean(enquiry)}">${clean(salon.visit.book)} ${arrow}</a>` : ""}
        </section>
        <section class="visit-block map-block" aria-labelledby="map-title">
          <h3 id="map-title">${clean(salon.visit.map)}</h3>
          <details class="visit-map">
            <summary>${clean(salon.visit.showMap)}</summary>
            <div class="map-frame"></div>
          </details>
          <a class="text-link" href="${clean(salon.mapLink)}">${clean(salon.visit.largerMap)} ${arrow}</a>
        </section>
      </div>
    </div>
  </section>
</main>
<footer>
  <div class="shell footer-inner">
    ${wordmark}
    <a class="text-link" href="${clean(salon.facebook)}">Find us on Facebook ${arrow}</a>
    <div class="demo-credit">
      <span>${clean(salon.photoCredit)}</span>
      <a class="text-link" href="mailto:${clean(salon.studioEmail)}">${clean(salon.studioName)}</a>
    </div>
  </div>
</footer>
<dialog class="look-dialog" aria-labelledby="detail-title">
  <button class="dialog-close" type="button" aria-label="Close lookbook detail" autofocus>×</button>
  <div class="detail-layout">
    <div class="detail-photo"><img alt="" width="640" height="800"></div>
    <div class="detail-copy">
      <h2 id="detail-title"></h2><p class="detail-description"></p>
      <h3>At your consultation</h3><p class="detail-tip"></p>
      <a class="button detail-enquiry">Ask about this look ${arrow}</a>
      <p class="detail-note">Illustrative style reference</p>
    </div>
  </div>
</dialog>
<nav class="contact-dock" aria-label="${clean(salon.contactBar.label)}">
  <a href="${tel}">
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a14 14 0 0 1-6-6l2-2Z"/></svg>
    ${clean(salon.contactBar.call)}
  </a>
  <a class="dock-enquiry" href="${clean(enquiry)}">
    <svg aria-hidden="true" viewBox="0 0 24 24">${whatsappNumber
      ? '<path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.4-4.8A9 9 0 1 1 21 11.5Z"/><path d="M9 7.5 8 8.7c.3 3.1 3.1 6 6.3 6.5l1.5-1.5-2.4-1.3-.9.8a8 8 0 0 1-2.7-2.7l.7-1Z"/>'
      : '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 6 8 6 8-6"/>'}</svg>
    ${clean(enquiryLabel)}
  </a>
</nav>`;

const menuButton = site.querySelector(".menu-toggle");
const compactNav = site.querySelector("#compact-nav");
function setMenu(open) {
  compactNav.hidden = !open;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menuButton.addEventListener("click", () => setMenu(compactNav.hidden));
document.addEventListener("click", (event) => {
  if (!compactNav.hidden && !menuButton.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !compactNav.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 770px)").addEventListener("change", () => setMenu(false));

const dialog = site.querySelector(".look-dialog");
const detailPhoto = dialog.querySelector("img");
site.querySelectorAll("[data-look]").forEach((button) => {
  button.addEventListener("click", () => {
    const look = salon.looks[Number(button.dataset.look)];
    detailPhoto.src = look.image;
    detailPhoto.alt = look.alt;
    dialog.querySelector("h2").textContent = look.name;
    dialog.querySelector(".detail-description").textContent = look.description;
    dialog.querySelector(".detail-tip").textContent = look.consultation;
    dialog.querySelector(".detail-enquiry").href = enquiryFor(
      `Hi ${salon.name}, I’m interested in “${look.name}” from the lookbook. Could we discuss this look and appointment availability?`
    );
    dialog.showModal();
    dialog.scrollTop = 0;
  });
});
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const hero = site.querySelector(".hero");
const featuresInHero = [...hero.querySelectorAll(".hero-feature")];
const heroPhotos = [...hero.querySelectorAll(".hero-layer")];
const previewButtons = [...hero.querySelectorAll("[data-slide]")];
const heroCount = hero.querySelector(".hero-count");
let featureIndex = 0;

function changeFeature(step) {
  featureIndex = (featureIndex + step + features.length) % features.length;
  featuresInHero.forEach((panel, i) => {
    const selected = i === featureIndex;
    previewButtons[i].setAttribute("aria-current", String(selected));
    panel.inert = !selected;
    panel.classList.toggle("is-current", selected);
    heroPhotos[i].classList.toggle("is-current", selected);
  });
  heroCount.textContent = `${featureIndex + 1} / ${features.length}`;
}

const playback = hero.querySelector(".hero-playback");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let playing = !reducedMotion.matches;
let heroVisible = false;
let timer;
let swipeStart = null;

function scheduleFeature() {
  clearTimeout(timer);
  if (features.length < 2 || !playing || !heroVisible || document.hidden || swipeStart) return;
  timer = setTimeout(() => {
    changeFeature(1);
    scheduleFeature();
  }, salon.heroPlayback.intervalMs);
}

function setPlayback(enabled) {
  playing = enabled;
  playback.classList.toggle("is-paused", !playing);
  playback.setAttribute("aria-label", playing ? salon.heroPlayback.pause : salon.heroPlayback.play);
  heroCount.setAttribute("aria-live", playing ? "off" : "polite");
  scheduleFeature();
}

playback.addEventListener("click", () => setPlayback(!playing));
hero.addEventListener("focusin", (event) => {
  if (event.target.closest(".hero-feature")) setPlayback(false);
});
previewButtons.forEach((button, i) => {
  button.addEventListener("click", () => {
    changeFeature(i - featureIndex);
    scheduleFeature();
  });
});
hero.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    changeFeature(Number(button.dataset.step));
    scheduleFeature();
  });
});

hero.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "touch" || !event.isPrimary || event.target.closest("a, button")) return;
  swipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  hero.setPointerCapture(event.pointerId);
  scheduleFeature();
});
hero.addEventListener("pointerup", (event) => {
  if (swipeStart?.id !== event.pointerId) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  if (Math.abs(dx) >= 40 && Math.abs(dx) > 1.4 * Math.abs(dy)) changeFeature(dx < 0 ? 1 : -1);
  swipeStart = null;
  scheduleFeature();
});
hero.addEventListener("lostpointercapture", (event) => {
  if (swipeStart?.id !== event.pointerId) return;
  swipeStart = null;
  scheduleFeature();
});

setPlayback(playing);
document.addEventListener("visibilitychange", scheduleFeature);
reducedMotion.addEventListener("change", () => setPlayback(!reducedMotion.matches));
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    scheduleFeature();
  }, { threshold: 0 }).observe(hero);
} else {
  heroVisible = true;
  scheduleFeature();
}

const map = site.querySelector(".visit-map");
map.addEventListener("toggle", () => {
  if (!map.open || map.querySelector("iframe")) return;
  const frame = document.createElement("iframe");
  frame.src = salon.mapEmbed;
  frame.title = "Map showing " + salon.name;
  map.querySelector(".map-frame").append(frame);
});


// Choose label contrast from the surface beneath each transparent button.
const dockLinks = [...site.querySelectorAll(".contact-dock a")];
let contrastFrame = 0;
function updateDockContrast() {
  contrastFrame = 0;
  const light = dockLinks.map(link => {
    const rect = link.getBoundingClientRect();
    const behind = document.elementsFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
      .find(element => !element.closest(".contact-dock"));
    return !behind?.closest(".hero, .visit, .team-intro, .look-image, .header");
  });
  dockLinks.forEach((link, i) => link.classList.toggle("on-light", light[i]));
}
function scheduleDockContrast() {
  if (!contrastFrame) contrastFrame = requestAnimationFrame(updateDockContrast);
}
window.addEventListener("scroll", scheduleDockContrast, { passive: true });
window.addEventListener("resize", scheduleDockContrast);
window.addEventListener("load", scheduleDockContrast);
scheduleDockContrast();
