
document.addEventListener("DOMContentLoaded", async function () {
  const app = document.getElementById("app-window");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  let content = {};

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (char) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[char];
    });
  }

  function showError(message) {
    app.innerHTML = `
      <section class="page-section">
        <h2>Materi belum dapat ditampilkan</h2>
        <p>${escapeHTML(message)}</p>
        <p>Pastikan file content.json sudah tersimpan di repository.</p>
      </section>
    `;
  }

  try {
    const response = await fetch("./content.json");

    if (!response.ok) {
      throw new Error("File content.json tidak ditemukan.");
    }

    content = await response.json();
  } catch (error) {
    showError(error.message);
    return;
  }

  const brand = content.brand || {};

  function productCards() {
    const products = content.products || [];

    if (!products.length) {
      return "<p>Produk akan segera ditampilkan.</p>";
    }

    return `
      <div class="product-grid">
        ${products.map(product => `
          <article class="product-card">
            <img
              src="${escapeHTML(product.image)}"
              alt="${escapeHTML(product.name)}"
              class="product-image"
              loading="lazy"
            >
            <div class="product-info">
              <span class="eyebrow">${escapeHTML(product.category)}</span>
              <h3>${escapeHTML(product.name)}</h3>
              <p>${escapeHTML(product.description)}</p>
              <small>Status: ${escapeHTML(product.status)}</small>
              <button class="text-button" data-product="${escapeHTML(product.id)}">
                Pelajari Produk →
              </button>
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
            <h3>${escapeHTML(item)}</h3>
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
            <p class="eyebrow">INNOVATION · COLLABORATION · TRANSFORMATION</p>
            <h1>Empowering Business Through <span>Innovation.</span></h1>
            <p class="hero-description">
              Satu mitra untuk transformasi teknologi, penguatan bisnis,
              dan pengembangan sumber daya manusia.
            </p>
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
          <p>
            MAI Solution Hub mengintegrasikan teknologi, konsultasi profesional,
            dan edukasi untuk membantu UMKM, perusahaan, dan organisasi berkembang.
          </p>
        </section>
        <section class="page-section">
          <h2>Our Products</h2>
          ${productCards()}
        </section>
      `,

      technology: `
        <section class="page-section">
          <p class="eyebrow">01 — TECHNOLOGY</p>
          <h1>Technology & Digital Innovation</h1>
          <p>Solusi digital, AI, sistem informasi, dan otomasi bisnis.</p>
          ${productCards()}
        </section>
      `,

      consulting: `
        <section class="page-section">
          <p class="eyebrow">02 — CONSULTING</p>
          <h1>Business & Management Consulting</h1>
          <p>Penguatan fondasi usaha, tata kelola, dan strategi pertumbuhan.</p>
          ${serviceCards(services.consulting)}
        </section>
      `,

      academy: `
        <section class="page-section">
          <p class="eyebrow">03 — ACADEMY</p>
          <h1>Learning & Professional Development</h1>
          <p>Pengembangan kompetensi individu dan organisasi.</p>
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
                ${item.image ? `<img class="product-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}">` : ""}
                <h3>${escapeHTML(item.title)}</h3>
                <p>${escapeHTML(item.description)}</p>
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
            <a class="btn-primary" href="https://wa.me/${escapeHTML(brand.whatsapp)}" target="_blank" rel="noopener">
              WhatsApp MAI
            </a>
            <a class="btn-secondary" href="mailto:${escapeHTML(brand.email)}">
              Email MAI
            </a>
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

  function renderProduct(productId) {
    const product = (content.products || []).find(item => item.id === productId);

    if (!product) {
      renderPage("technology");
      return;
    }

    app.innerHTML = `
      <section class="page-section product-detail">
        <button class="text-button" data-page="technology">← Kembali ke Technology</button>
        <img class="product-detail-image" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}">
        <p class="eyebrow">${escapeHTML(product.category)}</p>
        <h1>${escapeHTML(product.name)}</h1>
        <p>${escapeHTML(product.description)}</p>
        <p><strong>Status:</strong> ${escapeHTML(product.status)}</p>
        <a class="btn-primary" href="https://wa.me/${escapeHTML(brand.whatsapp)}?text=${encodeURIComponent("Saya ingin mengetahui lebih lanjut tentang " + product.name)}" target="_blank" rel="noopener">
          Konsultasikan Produk
        </a>
      </section>
    `;

    const image = app.querySelector("img");
    image.addEventListener("error", function () {
      this.style.display = "none";
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeMobileMenu() {
    if (nav) nav.classList.remove("open");
    if (menuToggle) {
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }

  document.addEventListener("click", function (event) {
    const pageButton = event.target.closest("[data-page]");
    const productButton = event.target.closest("[data-product]");

    if (productButton) {
      renderProduct(productButton.dataset.product);
      closeMobileMenu();
      return;
    }

    if (pageButton) {
      renderPage(pageButton.dataset.page);
      closeMobileMenu();
    }
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  renderPage("home");
});
