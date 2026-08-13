/* ==========================================================================
   CONFIGURAÇÃO DO CONTEÚDO
   Edite os dados abaixo para atualizar o site sem mexer no resto do código.
   ========================================================================== */

/**
 * Trabalhos do portfólio.
 * - title: nome do projeto/vídeo
 * - category: rótulo pequeno acima do título (ex: "Edição Dinâmica")
 * - videoUrl: link do vídeo (YouTube, etc). Deixe "" para marcar como "Em breve".
 * - cover: caminho/URL da imagem de capa. Deixe "" para usar a miniatura automática
 *   do YouTube (quando videoUrl for um link do YouTube) ou um placeholder.
 */
const portfolioItems = [
  { title: "Edit Carros", category: "Edição Dinâmica", videoUrl: "https://www.youtube.com/watch?v=U_ES5Gbi_W0", cover: "" },
  { title: "Rematch Edit", category: "Edit Jogos", videoUrl: "https://www.youtube.com/watch?v=8QT6aUgpxCc&t=15s", cover: "" },
  { title: "Edit Valorant", category: "Edit Jogos", videoUrl: "https://www.youtube.com/watch?v=M8B6h-q9wII", cover: "" },
  { title: "Edit Valorant", category: "Short-Edit", videoUrl: "https://www.youtube.com/watch?v=UJ9cI5YRjQY", cover: "" },
  { title: "Edit de CS", category: "Edição Completa", videoUrl: "https://www.youtube.com/watch?v=DZoBaW7h4L8", cover: "" },
  //{ title: "Projeto 6", category: "Vlog Edit", videoUrl: "", cover: "" },
];

/** Criadores/canais com quem já trabalhou. Edite os nomes livremente. */
const clientItems = ["EDIÇÃO DINÂMICA", " CONTEÚDO PARA REDES SOCIAIS", "FOCO EM RETENÇÃO"];

/** Redes sociais exibidas na seção de contato e no rodapé. */
const socialLinks = [
  {
    name: "X / Twitter",
    url: "https://x.com/FernandoXd89168",
    icon: "x",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/__esikz__/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@sskkzz69",
    icon: "tiktok",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@Skz69",
    icon: "youtube",
  },
];

/* ==========================================================================
   ÍCONES (SVG inline, sem dependências externas)
   ========================================================================== */

const icons = {
  x: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72c0 .8.87 1.29 1.55.87l10.87-6.86a1 1 0 0 0 0-1.7L9.55 4.27A1 1 0 0 0 8 5.14z"/></svg>`,
};

/* ==========================================================================
   RENDERIZAÇÃO
   ========================================================================== */

/** Extrai o ID de um link do YouTube (watch, youtu.be, embed ou shorts). */
function getYouTubeId(url) {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

/** Retorna a URL da miniatura automática do YouTube para um link de vídeo. */
function getYouTubeThumbnail(url) {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  grid.innerHTML = portfolioItems
    .map((item) => {
      const hasVideo = Boolean(item.videoUrl);
      const cover = item.cover || getYouTubeThumbnail(item.videoUrl);
      const hasCover = Boolean(cover);
      const tag = hasVideo ? "a" : "div";
      const href = hasVideo
        ? ` href="${item.videoUrl}" target="_blank" rel="noopener noreferrer"`
        : "";
      const coverBg = hasCover
        ? `<img src="${cover}" alt="${item.title}" loading="lazy" />`
        : `<div class="cover-placeholder">${icons.play}</div>`;

      return `
        <${tag} class="portfolio-card${hasVideo ? "" : " is-empty"}"${href}>
          <div class="portfolio-cover">
            ${coverBg}
            <div class="portfolio-play">${icons.play}</div>
          </div>
          <div class="portfolio-info">
            <span class="portfolio-tag">${item.category}</span>
            <h3 class="portfolio-title">${item.title}</h3>
            ${!hasVideo ? '<span class="portfolio-soon">Em breve</span>' : ""}
          </div>
        </${tag}>
      `;
    })
    .join("");
}

function renderClients() {
  const grid = document.getElementById("clientsGrid");
  grid.innerHTML = clientItems
    .map((name) => `<div class="client-card">${name}</div>`)
    .join("");
}

function renderSocials() {
  const contactGrid = document.getElementById("socialGrid");
  contactGrid.innerHTML = socialLinks
    .map(
      (social) => `
        <a class="social-btn" href="${social.url}" target="_blank" rel="noopener noreferrer">
          <span class="social-icon">${icons[social.icon]}</span>
          ${social.name}
        </a>
      `
    )
    .join("");
}

/* ==========================================================================
   INTERAÇÕES
   ========================================================================== */

function setupHeaderScroll() {
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    });
  });
}

function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  const onScroll = () => btn.classList.toggle("visible", window.scrollY > 600);
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupRevealOnScroll() {
  const targets = document.querySelectorAll(
    ".portfolio-card, .client-card, .section-head, .about-photo, .about-text"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

function setupFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ==========================================================================
   INIT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderPortfolio();
  renderClients();
  renderSocials();
  setupHeaderScroll();
  setupMobileNav();
  setupBackToTop();
  setupRevealOnScroll();
  setupFooterYear();
});
