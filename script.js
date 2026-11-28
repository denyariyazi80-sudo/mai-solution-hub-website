
document.addEventListener("DOMContentLoaded", async function () {
  const app = document.getElementById("app-window");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  try {
    const response = await fetch("./content.json");
    if (!response.ok) throw new Error("content.json tidak ditemukan.");
    var content = await response.json();
  } catch (error) {
    app.innerHTML = `<section class="page-section"><h2>Data belum dapat dimuat</h2><p>${esc(error.message)}</p></section>`;
    return;
  }

  const brand = content.brand || {};

  function division(id) {
    return (content.divisions || []).find(item => item.id === id) || {};
  }

  function divisionBanner(id) {
    const item = division(id);
    if (!item.name) return "";

    return `
      <div class="division-banner">
        <img src="${esc(item.image)}" alt="${esc(item.name)}">
        <div>
          <p class="eyebrow">${esc(item.tagline)}</p>
          <h2>${esc(item.name)}</h2>
          <p>${esc(item.description)}</p>
        </div>
      </div>
    `;
  }

  function productCards() {
    return `
      <div class="product-grid">
        ${(content.products || []).map(item => `
          <article class="product-card">
            ${item.image ? `<img class="product-image" src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">` : ""}
            <div class="product-info">
              <span class="eyebrow">${esc(item.category)}</span>
              <h3>${esc(item.name)}</h3>
              <p>${esc(item.description)}</p>
              <small>Status: ${esc(item.status)}</small>
              <button class="text-button" data-product="${esc(item.id)}">Pelajari Produk →</button>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function legalityCards() {
    return `
      <div class="product-grid">
        ${(content.legalities || []).map(item => `
          <article class="product-card">
            <img class="product-image" src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">
            <div class="product-info">
              <h3>${esc(item.name)}</h3>
              <p>${esc(item.description)}</p>
              <a class="text-button" href="https://wa.me/${esc(brand.whatsapp)}?text=${encodeURIComponent("Saya ingin konsultasi " + item.name)}" target="_blank" rel="noopener">Konsultasi WhatsApp →</a>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  function serviceCards(items) {
    return `
      <div class="service-grid">
        ${(items || []).map(item => `
          <article class="service-card">
            <h3>${esc(item)}</h3>
          </article>
        `).join("")}
      </div>
    `;
  }

  function renderPage(page) {
    const services = content.services || {};

    const pages = {
      home: `
        <section class="hero page-section">
          <div class="hero-content">
            <p class="eyebrow">${esc(brand.tagline)}</p>
            <h1>Empowering Business Through <span>Innovation.</span></h1>
            <p class="hero-description">${esc(brand.positioning)}</p>
            <div class="hero-buttons">
              <button class="btn-primary" data-page="technology">Jelajahi Solusi</button>
              <button class="btn-secondary" data-page="contact">Hubungi MAI</button>
            </div>
          </div>
          <div class="hero-visual">
            <div class="visual-card">
              <span>MAI</span>
              <h2>One Stop Business Solution</h2>
              <p>Technology · Consulting · Academy</p>
            </div>
          </div>
        </section>
        <section class="intro page-section">
          <p class="eyebrow">THE MAI ECOSYSTEM</p>
          <h2>Satu Mitra, Beragam Solusi untuk Pertumbuhan Bisnis</h2>
          <p>MAI Solution Hub mengintegrasikan teknologi, konsultasi profesional, dan edukasi untuk membantu UMKM, perusahaan, dan organisasi berkembang.</p>
        </section>
        <section class="page-section">
          <h2>Tiga Divisi MAI</h2>
          <div class="division-grid">
            ${["consulting", "technology", "academy"].map(id => {
              const item = division(id);
              return `
                <article class="division-card">
                  <img src="${esc(item.image)}" alt="${esc(item.name)}">
                  <h3>${esc(item.name)}</h3>
                  <p>${esc(item.description)}</p>
                  <button class="text-button" data-page="${id}">Jelajahi Divisi →</button>
                </article>
              `;
            }).join("")}
          </div>
        </section>
        <section class="page-section">
          <h2>Produk Unggulan</h2>
          ${productCards()}
        </section>
      `,

      technology: `
        <section class="page-section">
          ${divisionBanner("technology")}
          <h1>Technology & Digital Innovation</h1>
          <p>Pengembangan teknologi digital, AI, sistem informasi, dan otomasi bisnis.</p>
          <h2>Produk dan Solusi Teknologi</h2>
          ${productCards()}
          <h2>Layanan Technology</h2>
          ${serviceCards(services.technology)}
        </section>
      `,

      consulting: `
        <section class="page-section">
          ${divisionBanner("consulting")}
          <h1>Business & Management Consulting</h1>
          <p>Pendampingan legalitas, penguatan bisnis, compliance, dan tata kelola organisasi.</p>
          <h2>Layanan Legalitas Usaha</h2>
          ${legalityCards()}
          <h2>Konsultasi dan Pengembangan Bisnis</h2>
          ${serviceCards(services.consulting)}
        </section>
      `,

      academy: `
        <section class="page-section">
          ${divisionBanner("academy")}
          <h1>Learning & Professional Development</h1>
          <p>Program pembelajaran dan pengembangan kompetensi individu maupun organisasi.</p>
          <h2>Program Academy</h2>
<div class="product-grid academy-grid">
  ${(content.academy_programs || []).map(item => `
    <article class="product-card academy-card">
      <img class="product-image academy-image" src="${esc(item.image)}" alt="${esc(item.name)}" loading="lazy">
      <div class="product-info">
        <h3>${esc(item.name)}</h3>
        <p>${esc(item.description)}</p>
        <a class="text-button" href="https://wa.me/${esc(brand.whatsapp)}?text=${encodeURIComponent("Saya tertarik dengan program " + item.name)}" target="_blank" rel="noopener">Tanya Program →</a>
      </div>
    </article>
  `).join("")}
</div>
<h2>Layanan Pengembangan Kompetensi</h2>
${serviceCards(services.academy)}
        </section>
      `,

      portfolio: `
        <section class="page-section">
          <p class="eyebrow">OUR PORTFOLIO</p>
          <h1>Projects & Business Solutions</h1>
          <p>Dokumentasi proyek dan karya MAI Solution Hub.</p>
          ${(content.portfolio || []).length
            ? content.portfolio.map(item => `
              <article class="service-card">
                ${item.image ? `<img class="product-image" src="${esc(item.image)}" alt="${esc(item.title)}">` : ""}
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description)}</p>
              </article>
            `).join("")
            : "<p>Dokumentasi proyek akan segera ditampilkan.</p>"
          }
        </section>
      `,

      contact: `
        <section class="contact page-section">
          <p class="eyebrow">LET'S COLLABORATE</p>
          <h1>Let's Grow Your Business Together</h1>
          <p>Konsultasikan kebutuhan teknologi dan bisnis Anda bersama MAI.</p>
          <div class="hero-buttons">
            <a class="btn-primary" href="https://wa.me/${esc(brand.whatsapp)}" target="_blank" rel="noopener">WhatsApp MAI</a>
            <a class="btn-secondary" href="mailto:${esc(brand.email)}">Email MAI</a>
          </div>
        </section>
      `
    };

    app.innerHTML = pages[page] || pages.home;

    document.querySelectorAll(".nav-link").forEach(button => {
      button.classList.toggle("active", button.dataset.page === page);
    });

    app.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", function () {
        this.style.display = "none";
      });
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderProduct(id) {
    const item = (content.products || []).find(product => product.id === id);
    if (!item) return renderPage("technology");

    app.innerHTML = `
      <section class="page-section product-detail">
        <button class="text-button" data-page="technology">← Kembali ke Technology</button>
        ${item.image ? `<img class="product-detail-image" src="${esc(item.image)}" alt="${esc(item.name)}">` : ""}
        <p class="eyebrow">${esc(item.category)}</p>
        <h1>${esc(item.name)}</h1>
        <p>${esc(item.description)}</p>
        <p><strong>Status:</strong> ${esc(item.status)}</p>
        <a class="btn-primary" href="https://wa.me/${esc(brand.whatsapp)}?text=${encodeURIComponent("Saya ingin mengetahui lebih lanjut tentang " + item.name)}" target="_blank" rel="noopener">Konsultasikan Produk</a>
      </section>
    `;

    app.querySelectorAll("img").forEach(img => {
      img.addEventListener("error", () => img.style.display = "none");
    });
  }

  function closeMenu() {
    if (nav) nav.classList.remove("open");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  document.addEventListener("click", function (event) {
    const productButton = event.target.closest("[data-product]");
    const pageButton = event.target.closest("[data-page]");

    if (productButton) {
      renderProduct(productButton.dataset.product);
      closeMenu();
      return;
    }

    if (pageButton) {
      renderPage(pageButton.dataset.page);
      closeMenu();
    }
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      menuToggle.textContent = open ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(open));
    });
  }

  renderPage("home");
});
