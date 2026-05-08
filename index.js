// ============================================================
//  VIRALIN — Edge Domain Directory
//  Cloudflare Workers · Config via wrangler env vars
//  v9.0 · Optimized UI/UX + SEO · Professional Landing Page
// ============================================================

// ████████████████████████████████████████████████████████████
//  FALLBACK CONFIG
// ████████████████████████████████████████████████████████████

const FALLBACK_DOMAINS = [
  { 
    name: "Sangelink", 
    url: "https://z1.sange.link", 
    desc: "Koleksi video bokep viral terbaru setiap hari – update nonstop, banyak genre, cocok buat yang suka konten fresh.", 
    tags: ["bokep", "viral", "update-harian", "gratis"] 
  },
  { 
    name: "Kocokin", 
    url: "https://z1.kocokin.top", 
    desc: "Nonton streaming bokep gratis tanpa buffer – server cepat, HD, langsung tonton tanpa ribet.", 
    tags: ["bokep", "streaming", "HD", "2026", "gratis"] 
  },
  { 
    name: "Colmekin", 
    url: "https://z1.colmekin.top", 
    desc: "Situs bokep lokal Indonesia terlengkap – mulai dari video indo, semi, sampai skandal terbaru.", 
    tags: ["bokep", "indo", "lokal", "terlengkap", "skandal"] 
  },
  { 
    name: "Viralin", 
    url: "https://z1.viralin.top", 
    desc: "Bokep skandal viral kualitas amatir – video asli, panas, dan paling dicari pecinta konten real.", 
    tags: ["bokep", "amatir", "skandal", "viral", "non-profesional"] 
  },
  { 
    name: "Enakin", 
    url: "https://z1.enakin.top", 
    desc: "Video remaja indo terupdate – konten muda-mudi, fresh, dan selalu trending setiap minggu.", 
    tags: ["bokep", "remaja", "indo", "trending", "2026"] 
  },
  { 
    name: "Javbosku", 
    url: "https://vod.javbosku.com", 
    desc: "Koleksi bokep jepang setiap hari – JAV terlengkap, subtitle indo, artis favorit kamu.", 
    tags: ["bokep", "jepang", "JAV", "sub-indo", "artis-jepang"] 
  },
  { 
    name: "Konten21", 
    url: "https://z1.konten21.com", 
    desc: "Streaming bokep gratis tanpa buffer – kualitas 4K, loading kilat, cocok buat nonton malam-malam.", 
    tags: ["bokep", "2026", "streaming", "4K", "no-buffer"] 
  },
  { 
    name: "Indobosku", 
    url: "https://z1.indobosku.com", 
    desc: "Bokep indonesia skandal viral – khusus konten lokal paling panas, terbaru, dan eksklusif.", 
    tags: ["bokep", "indo", "skandal", "viral", "eksklusif"] 
  },
  { 
    name: "Aibokep", 
    url: "https://z1.aibokep.com", 
    desc: "Video dewasa barat terupdate – koleksi bokep barat HD, aktris terkenal, dan scene panas.", 
    tags: ["bokep", "barat", "HD", "2026", "artis-barat"] 
  },
  { 
    name: "Bokepbagus", 
    url: "https://z1.bokepbagus.com", 
    desc: "Video dewasa indo terupdate – nomor 1 untuk bokep indo berkualitas, streaming mulus, tanpa iklan mengganggu.", 
    tags: ["bokep", "indo", "terupdate", "no-iklan", "streaming"] 
  },
];

const FALLBACK_TAGS = ["bokep", "viral", "indo", "jepang", "barat", "streaming", "HD", "2026", "gratis", "skandal", "amatir", "update-harian", "no-iklan"];

const FALLBACK_CONFIG = {
  brand:       "KONTEN21",
  tld:         ".COM",
  tagline:     "Direktori situs bokep terbaru dan terpercaya Indonesia",
  timeout:     7000,
  siteUrl:     "https://konten21.com",
  siteTitle:   "konten21.com – Direktori Situs Bokep Viral Terlengkap & Terupdate",
  description: "konten21.com adalah direktori khusus situs bokep terpercaya di Indonesia. Temukan puluhan situs dewasa pilihan, lengkap dengan status akses real-time, filter kategori, dan update harian. Nonton bokep jadi lebih mudah dan aman.",
  keywords:    "bokep, situs bokep, video bokep, streaming bokep, bokep indo, bokep viral, igo, semi, link bokep, direktori bokep",
  author:      "konten21.com",
  locale:      "id_ID",
  themeColor:  "#07090e",
  // ── Article section (bisa diubah via ENV) ──
  articleEnabled: true,
  articleTitle:   "Apa Itu konten21.com? Direktori Situs Bokep Terlengkap di Indonesia",
  articleContent: `<p>Di era digital yang serba terbuka, menikmati konten dewasa seperti video bokep menjadi pilihan banyak orang. Namun, mencari situs bokep yang masih aktif, tidak diblokir, dan aman dari malware seringkali merepotkan. <strong>konten21.com</strong> hadir sebagai solusi: sebuah direktori khusus situs bokep yang mengumpulkan puluhan link bokep terbaru dari berbagai genre dalam satu platform yang mudah digunakan.</p>
<p>Berbeda dari direktori biasa, konten21.com dilengkapi dengan teknologi <strong>pengecekan status real-time</strong> yang bekerja langsung dari browser kamu. Sistem kami mendeteksi apakah sebuah domain bokep dapat diakses, sedang lambat, diblokir ISP, atau benar-benar offline — semuanya transparan dan akurat. Tidak perlu buka satu per satu untuk coba-coba!</p>
<h3>Mengapa konten21.com Direktori Bokep Paling Dicari?</h3>
<p>Sistem dual-probe kami menggabungkan pengecekan dari sisi server (Cloudflare Edge) dan sisi client (browser pengguna). Ini memungkinkan deteksi yang sangat akurat: kami bisa membedakan antara server bokep yang memang mati versus domain yang diblokir oleh ISP Indonesia (seperti Indihome, Telkomsel, dll). Tidak ada lagi kebingungan soal "apakah situsnya down atau diblokir?"</p>
<p>Selain itu, semua link dialihkan melalui token HMAC-signed yang bersifat sementara — artinya URL asli situs bokep tidak pernah terekspos ke publik, melindungi kamu dari pelacak dan menjaga privasi.</p>
<h3>Fitur Unggulan untuk Pecinta Bokep</h3>
<p>konten21.com menawarkan filter kategori (bokep barat, jepang, indo, semi, igo, dll), pencarian teks instan, penanda favorit yang tersimpan di browser, serta status real-time apakah link masih hidup atau diblokir. Daftar domain bokep diperbarui setiap hari untuk memastikan kamu selalu punya akses ke situs-situs bokep terbaru.</p>
<p>Jadi, jika kamu mencari situs bokep streaming terbaru, video viral, atau link alternatif bokep yang tidak diblokir, <strong>konten21.com</strong> adalah teman setiamu.</p>`,
  // ── FAQ section (disesuaikan untuk konten dewasa) ──
  faqEnabled: true,
  faqItems: [
    {
      q: "Apa itu konten21.com?",
      a: "konten21.com adalah direktori khusus situs bokep terpercaya di Indonesia. Kami mengumpulkan link-link situs dewasa pilihan dari berbagai genre dan menyediakan pengecekan status akses secara real-time, sehingga kamu selalu tahu apakah sebuah domain bokep bisa diakses atau sudah diblokir."
    },
    {
      q: "Apakah semua situs bokep di sini gratis?",
      a: "Sebagian besar situs yang kami daftarkan menyediakan konten gratis. Namun beberapa mungkin memiliki fitur premium berbayar. Setiap situs akan ditandai jika ada informasi berbayar."
    },
    {
      q: "Bagaimana cara mengetahui situs bokep masih hidup atau diblokir?",
      a: "Kami menggunakan sistem dual-probe: pengecekan dari Cloudflare Edge (server-side) dan dari browser kamu langsung (client-side). Kombinasi keduanya memberi tahu status 'Online', 'Lambat', 'Diblokir ISP', atau 'Offline'."
    },
    {
      q: "Apakah aman menggunakan konten21.com?",
      a: "Ya. Semua redirect menggunakan token HMAC-signed sementara sehingga URL asli situs bokep tidak pernah terlihat. Kami tidak menyimpan riwayat klik atau data pribadi. Sebagai pengguna, selalu gunakan antivirus dan VPN untuk keamanan ekstra saat mengakses situs dewasa."
    },
    {
      q: "Apa arti status 'Diblokir ISP'?",
      a: "Status 'Diblokir ISP' berarti server situs bokep tersebut aktif dan bisa dijangkau dari luar Indonesia, namun ISP (provider internet) kamu memblokir akses — biasanya akibat pemblokiran dari Kominfo. Solusinya gunakan VPN atau ganti DNS."
    },
    {
      q: "Apakah ada API untuk mengakses data domain bokep?",
      a: "Ya! API publik tersedia di /api/domains. Kamu bisa filter berdasarkan kategori bokep. Dokumentasi ada di halaman API."
    },
    {
      q: "Seberapa sering daftar domain bokep diperbarui?",
      a: "Daftar domain diperbarui setiap hari. Status akses dicek secara otomatis setiap kali halaman dimuat, jadi informasi selalu terkini."
    },
    {
      q: "Bagaimana cara menambahkan situs bokep favorit saya?",
      a: "Klik tombol 'Fav' di kartu domain mana pun. Favorit kamu tersimpan di browser (localStorage) tanpa perlu akun, dan bisa diakses melalui filter 'Favorit'."
    }
  ],
};

function resolveConfig(env) {
  // Parse FAQ from env
  let faqItems = FALLBACK_CONFIG.faqItems;
  if (env.FAQ_JSON) {
    try { faqItems = JSON.parse(env.FAQ_JSON); } catch (_) {}
  }

  const cfg = {
    brand:          env.BRAND          || FALLBACK_CONFIG.brand,
    tld:            env.TLD            || FALLBACK_CONFIG.tld,
    tagline:        env.TAGLINE        || FALLBACK_CONFIG.tagline,
    timeout:        parseInt(env.TIMEOUT_MS || '') || FALLBACK_CONFIG.timeout,
    siteUrl:        env.SITE_URL       || FALLBACK_CONFIG.siteUrl,
    siteTitle:      env.SITE_TITLE     || FALLBACK_CONFIG.siteTitle,
    description:    env.DESCRIPTION    || FALLBACK_CONFIG.description,
    keywords:       env.KEYWORDS       || FALLBACK_CONFIG.keywords,
    author:         env.AUTHOR         || FALLBACK_CONFIG.author,
    locale:         env.LOCALE         || FALLBACK_CONFIG.locale,
    themeColor:     env.THEME_COLOR    || FALLBACK_CONFIG.themeColor,
    linkSecret:     env.LINK_SECRET    || 'viralin-default-secret-change-me',
    tokenTtlMs:     parseInt(env.TOKEN_TTL_MS || '') || 60 * 60 * 1000,
    // ── Article ──
    articleEnabled: env.ARTICLE_ENABLED !== undefined ? env.ARTICLE_ENABLED !== 'false' : FALLBACK_CONFIG.articleEnabled,
    articleTitle:   env.ARTICLE_TITLE   || FALLBACK_CONFIG.articleTitle,
    articleContent: env.ARTICLE_CONTENT || FALLBACK_CONFIG.articleContent,
    // ── FAQ ──
    faqEnabled:     env.FAQ_ENABLED !== undefined ? env.FAQ_ENABLED !== 'false' : FALLBACK_CONFIG.faqEnabled,
    faqItems,
  };

  let domains = FALLBACK_DOMAINS;
  let tags    = FALLBACK_TAGS;

  if (env.DOMAINS_JSON) {
    try { domains = JSON.parse(env.DOMAINS_JSON); } catch (_) {}
  }
  if (env.TAGS_JSON) {
    try { tags = JSON.parse(env.TAGS_JSON); } catch (_) {}
  }
  if (!env.TAGS_JSON) {
    const derived = [...new Set(domains.flatMap(d => d.tags || []))];
    if (derived.length) tags = derived;
  }

  return { cfg, domains, tags };
}

// ████████████████████████████████████████████████████████████
//  TOKEN HELPERS — HMAC-SHA256 signed redirect tokens
// ████████████████████████████████████████████████████████████

// Import HMAC key from secret string
async function importHmacKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']
  );
}

// base64url encode/decode (URL-safe, no padding)
function b64uEncode(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}
function b64uDecode(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  return Uint8Array.from(bin, c => c.charCodeAt(0));
}

// Generate a signed token: "<payload_b64u>.<sig_b64u>"
// payload = "idx:expiry_unix_seconds"
async function makeToken(idx, secret, ttlMs) {
  const expiry  = Math.floor((Date.now() + ttlMs) / 1000);
  const payload = `${idx}:${expiry}`;
  const key     = await importHmacKey(secret);
  const sig     = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
  return `${b64uEncode(new TextEncoder().encode(payload))}.${b64uEncode(sig)}`;
}

// Verify token, return {idx, expiry} or null if invalid/expired
async function verifyToken(token, secret) {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const payloadBytes = b64uDecode(parts[0]);
    const sigBytes     = b64uDecode(parts[1]);
    const payload      = new TextDecoder().decode(payloadBytes);
    const [idxStr, expiryStr] = payload.split(':');
    if (!idxStr || !expiryStr) return null;
    const expiry = parseInt(expiryStr, 10);
    if (isNaN(expiry) || Date.now() / 1000 > expiry) return null; // expired
    const key   = await importHmacKey(secret);
    const valid = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payload));
    if (!valid) return null;
    return { idx: parseInt(idxStr, 10), expiry };
  } catch { return null; }
}

// ████████████████████████████████████████████████████████████
//  HELPERS
// ████████████████████████████████████████████████████████████

function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function fnv32(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36).slice(0, 6);
}

function getPersistentClass(base, urlPath, domain) {
  const hourSlot = Math.floor(Date.now() / 3600000);
  return `c_${fnv32(`${domain}:${urlPath}:${hourSlot}:${base}`)}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function makeETag(content) {
  return `"${fnv32(String(content.length) + String(Math.floor(Date.now() / 3600000)))}"`;
}

// ████████████████████████████████████████████████████████████
//  SECURITY HEADERS
// ████████████████████████████████████████████████████████████

function applySecurityHeaders(headers) {
  headers.set('X-Content-Type-Options',   'nosniff');
  headers.set('X-Frame-Options',          'SAMEORIGIN');
  headers.set('Referrer-Policy',          'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy',       'camera=(), microphone=(), geolocation=()');
  headers.set('X-XSS-Protection',         '1; mode=block');
  return headers;
}

function htmlResponse(html, status = 200) {
  const etag    = makeETag(html);
  const headers = new Headers({
    'Content-Type':  'text/html;charset=UTF-8',
    'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    'Vary':          'Accept-Encoding',
    'ETag':          etag,
  });
  applySecurityHeaders(headers);
  return new Response(html, { status, headers });
}

// ████████████████████████████████████████████████████████████
//  SHARED CSS — Professional Dark Theme
// ████████████████████████████████████████████████████████████

const SHARED_CSS = `
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --bg:#07090e;
  --surface:#0c0f18;
  --surface2:#111520;
  --surface3:#161c2a;
  --surface4:#1c2334;
  --border:rgba(255,255,255,.055);
  --border2:rgba(255,255,255,.09);
  --border3:rgba(255,255,255,.15);
  --text:#e2e8f4;
  --text2:#8fa0bc;
  --muted:#4e607a;
  --muted2:#2a3448;
  --safe:#22d36e;
  --safe-bg:rgba(34,211,110,.07);
  --safe-border:rgba(34,211,110,.22);
  --block:#ff4d4d;
  --block-bg:rgba(255,77,77,.07);
  --block-border:rgba(255,77,77,.22);
  --check:#4d9eff;
  --check-bg:rgba(77,158,255,.07);
  --check-border:rgba(77,158,255,.22);
  --down:#ff8c42;
  --down-bg:rgba(255,140,66,.07);
  --down-border:rgba(255,140,66,.22);
  --slow:#e8c84a;
  --slow-bg:rgba(232,200,74,.07);
  --slow-border:rgba(232,200,74,.22);
  --accent:#4d9eff;
  --accent2:#7b6ef6;
  --amber:#ffb443;
  --mono:'JetBrains Mono',ui-monospace,'Cascadia Code','Fira Code',monospace;
  --sans:'IBM Plex Sans',system-ui,-apple-system,sans-serif;
  --radius:12px;
  --radius-sm:7px;
  --radius-xs:4px;
  --shadow:0 4px 24px rgba(0,0,0,.35);
  --shadow-lg:0 12px 48px rgba(0,0,0,.5);
  --glow-accent:0 0 20px rgba(77,158,255,.15);
}
body.light{
  --bg:#f0f4fb;
  --surface:#fff;
  --surface2:#f4f7fd;
  --surface3:#ebeff8;
  --surface4:#e2e8f2;
  --border:rgba(0,0,0,.07);
  --border2:rgba(0,0,0,.11);
  --border3:rgba(0,0,0,.18);
  --text:#0d1526;
  --text2:#3d5070;
  --muted:#6b7fa0;
  --muted2:#b0bcce;
  --safe:#129a4e;
  --safe-bg:rgba(18,154,78,.07);
  --safe-border:rgba(18,154,78,.28);
  --block:#cc2222;
  --block-bg:rgba(204,34,34,.07);
  --block-border:rgba(204,34,34,.28);
  --check:#1a6fd4;
  --check-bg:rgba(26,111,212,.07);
  --check-border:rgba(26,111,212,.25);
  --down:#c95c10;
  --down-bg:rgba(201,92,16,.07);
  --down-border:rgba(201,92,16,.25);
  --slow:#9a7a00;
  --slow-bg:rgba(154,122,0,.07);
  --slow-border:rgba(154,122,0,.25);
  --accent:#1a6fd4;
  --accent2:#5c47e8;
  --amber:#c47800;
  --shadow:0 4px 16px rgba(0,0,0,.1);
  --shadow-lg:0 12px 40px rgba(0,0,0,.18);
  --glow-accent:0 0 20px rgba(26,111,212,.1);
}
html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased}
body{
  background:var(--bg);
  color:var(--text);
  font-family:var(--sans);
  min-height:100vh;
  line-height:1.6;
  transition:background .3s,color .3s;
}
/* Subtle noise texture */
body::before{
  content:'';position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.025'/%3E%3C/svg%3E");
  opacity:.4;
}
.wrap{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:0 20px}
@media(min-width:640px){.wrap{padding:0 32px}}
@media(min-width:1024px){.wrap{padding:0 40px}}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
`;

// ████████████████████████████████████████████████████████████
//  BUILD HTML — HOMEPAGE
// ████████████████████████████████████████████████████████████

function buildHomepageHTML(cfg, domains, tags) {
  const { brand, tld, tagline, timeout, siteUrl, siteTitle, description, keywords, author, locale, themeColor,
          articleEnabled, articleTitle, articleContent, faqEnabled, faqItems } = cfg;
  // Strip real URLs — client only gets display info. URL resolution happens server-side via /api/token + /go/
  const domainsJson = JSON.stringify(domains.map(d => ({
    name: d.name,
    host: (() => { try { return new URL(d.url).hostname; } catch { return ''; } })(),
    desc: d.desc || '',
    tags: d.tags || [],
  })));
  const tagsJson    = JSON.stringify(tags);

  const itemListElements = domains.map((d, i) => ({
    "@type": "ListItem", "position": i + 1,
    "name": d.name, "description": d.desc,
    "url": cfg.siteUrl + '/go/' + slugify(d.name), // shortlink, bukan URL asli
  }));

  const faqSchema = faqEnabled && faqItems.length ? {
    "@type": "FAQPage",
    "@id": siteUrl + "/#faq",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  } : null;

  const articleSchema = articleEnabled ? {
    "@type": "Article",
    "@id": siteUrl + "/#article",
    "headline": articleTitle,
    "description": description,
    "url": siteUrl,
    "inLanguage": "id-ID",
    "author": { "@type": "Organization", "name": author, "url": siteUrl },
    "publisher": { "@type": "Organization", "name": author, "url": siteUrl },
    "isPartOf": { "@id": siteUrl + "/#website" },
  } : null;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteUrl + "/#website",
        "url": siteUrl,
        "name": siteTitle,
        "description": description,
        "inLanguage": "id-ID",
        "author": { "@type": "Organization", "name": author, "url": siteUrl },
        "potentialAction": {
          "@type": "SearchAction",
          "target": { "@type": "EntryPoint", "urlTemplate": siteUrl + "/?q={search_term_string}" },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ItemList",
        "@id": siteUrl + "/#itemlist",
        "name": "Daftar Domain Viral Indonesia",
        "description": description,
        "url": siteUrl,
        "numberOfItems": domains.length,
        "itemListElement": itemListElements,
      },
      {
        "@type": "BreadcrumbList",
        "@id": siteUrl + "/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Beranda", "item": siteUrl },
        ],
      },
      ...(articleSchema ? [articleSchema] : []),
      ...(faqSchema ? [faqSchema] : []),
    ],
  });

  return `<!DOCTYPE html>
<html lang="id" prefix="og: https://ogp.me/ns#">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>${escapeHtml(siteTitle)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="keywords" content="${escapeHtml(keywords)}">
<meta name="author" content="${escapeHtml(author)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta name="theme-color" content="${escapeHtml(themeColor)}" id="meta-theme">
<link rel="canonical" href="${escapeHtml(siteUrl)}/">
<meta property="og:type" content="website">
<meta property="og:url" content="${escapeHtml(siteUrl)}/">
<meta property="og:title" content="${escapeHtml(siteTitle)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:site_name" content="${escapeHtml(brand + tld)}">
<meta property="og:locale" content="${escapeHtml(locale)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(siteTitle)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${jsonLd}</script>
<style>
${SHARED_CSS}

/* ═══════════════════════════════════════════
   HEADER + HERO
═══════════════════════════════════════════ */
.site-header{
  padding:32px 0 0;
  display:flex;align-items:center;justify-content:space-between;gap:16px;
}
.brand-lockup{display:flex;align-items:center;gap:12px;text-decoration:none}
.brand-icon{
  width:38px;height:38px;border-radius:10px;
  background:linear-gradient(135deg,var(--accent) 0%,var(--accent2) 100%);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--mono);font-size:13px;font-weight:700;color:#fff;
  box-shadow:0 4px 12px rgba(77,158,255,.35);flex-shrink:0;
}
.brand-text{display:flex;flex-direction:column;gap:1px}
.brand-name{
  font-family:var(--mono);font-size:18px;font-weight:600;
  color:var(--text);letter-spacing:.04em;line-height:1;
}
.brand-name span{color:var(--accent)}
.brand-sub{font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.06em}
.header-nav{display:flex;align-items:center;gap:8px}
.nav-btn{
  background:transparent;border:1px solid var(--border2);
  color:var(--text2);padding:7px 14px;border-radius:var(--radius-sm);
  font-family:var(--mono);font-size:11px;font-weight:500;
  cursor:pointer;transition:all .2s;text-decoration:none;display:inline-flex;align-items:center;gap:6px;
}
.nav-btn:hover{border-color:var(--border3);color:var(--text);background:var(--surface2)}
.nav-btn.primary{
  background:linear-gradient(135deg,rgba(77,158,255,.15),rgba(123,110,246,.15));
  border-color:rgba(77,158,255,.3);color:var(--accent);
}
.nav-btn.primary:hover{background:linear-gradient(135deg,rgba(77,158,255,.22),rgba(123,110,246,.22));box-shadow:var(--glow-accent)}

/* ── Hero Section ── */
.hero{
  padding:52px 0 44px;
  border-bottom:1px solid var(--border);
}
.hero-badge{
  display:inline-flex;align-items:center;gap:7px;
  background:var(--surface2);border:1px solid var(--border2);
  padding:5px 12px;border-radius:20px;margin-bottom:20px;
  font-family:var(--mono);font-size:10px;color:var(--muted);letter-spacing:.06em;
}
.hero-badge-dot{width:6px;height:6px;border-radius:50%;background:var(--safe);animation:live-pulse 2s ease-in-out infinite}
@keyframes live-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.8)}}
.hero-title{
  font-family:var(--sans);font-size:clamp(28px,5vw,46px);font-weight:600;
  color:var(--text);line-height:1.2;letter-spacing:-.02em;max-width:680px;margin-bottom:16px;
}
.hero-title .hl{
  background:linear-gradient(90deg,var(--accent),var(--accent2));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hero-desc{
  font-size:15px;color:var(--text2);max-width:560px;line-height:1.75;margin-bottom:32px;
}
.hero-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.cta-primary{
  display:inline-flex;align-items:center;gap:8px;
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  color:#fff;padding:12px 24px;border-radius:var(--radius-sm);
  font-family:var(--sans);font-size:14px;font-weight:600;
  text-decoration:none;border:none;cursor:pointer;
  box-shadow:0 4px 20px rgba(77,158,255,.4);transition:all .2s;
}
.cta-primary:hover{transform:translateY(-1px);box-shadow:0 6px 28px rgba(77,158,255,.5)}
.cta-secondary{
  display:inline-flex;align-items:center;gap:8px;
  background:transparent;border:1px solid var(--border2);
  color:var(--text2);padding:11px 22px;border-radius:var(--radius-sm);
  font-family:var(--sans);font-size:14px;font-weight:500;
  text-decoration:none;cursor:pointer;transition:all .2s;
}
.cta-secondary:hover{border-color:var(--border3);color:var(--text);background:var(--surface2)}
.hero-meta{
  margin-top:28px;display:flex;flex-wrap:wrap;gap:20px;
  padding-top:24px;border-top:1px solid var(--border);
}
.hero-meta-item{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text2)}
.hero-meta-item strong{color:var(--text);font-weight:600}
.hero-meta-item svg{color:var(--muted)}

/* ═══════════════════════════════════════════
   STATS BAR
═══════════════════════════════════════════ */
.statsbar{
  display:grid;grid-template-columns:repeat(6,1fr);
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);overflow:hidden;margin:28px 0 0;
}
.stat{flex:1;display:flex;flex-direction:column;gap:3px;padding:16px 20px;position:relative;transition:background .2s}
.stat:hover{background:var(--surface2)}
.stat+.stat{border-left:1px solid var(--border)}
.stat-num{
  font-family:var(--mono);font-size:24px;font-weight:600;
  color:var(--text);line-height:1;letter-spacing:-.03em;
}
.stat-num.g{color:var(--safe)}.stat-num.r{color:var(--block)}.stat-num.c{color:var(--check)}
.stat-label{font-family:var(--mono);font-size:9px;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;margin-top:1px}

/* ═══════════════════════════════════════════
   TOOLBAR
═══════════════════════════════════════════ */
.section-header{
  display:flex;align-items:center;justify-content:space-between;
  padding:32px 0 16px;gap:16px;flex-wrap:wrap;
}
.section-title{
  font-family:var(--sans);font-size:15px;font-weight:600;color:var(--text);
  display:flex;align-items:center;gap:8px;
}
.section-count{
  font-family:var(--mono);font-size:11px;color:var(--muted);
  background:var(--surface2);border:1px solid var(--border);
  padding:2px 8px;border-radius:20px;
}
.toolbar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
.search-wrap{flex:1;min-width:220px;position:relative}
.search-icon{position:absolute;left:13px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}
#search-input{
  width:100%;background:var(--surface);border:1px solid var(--border2);
  color:var(--text);padding:10px 14px 10px 40px;
  border-radius:var(--radius-sm);font-size:13px;font-family:var(--sans);outline:none;
  transition:border-color .2s,box-shadow .2s;
}
#search-input::placeholder{color:var(--muted)}
#search-input:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(77,158,255,.12)}
.filters{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.filter-btn{
  background:var(--surface2);border:1px solid var(--border);
  color:var(--muted);padding:7px 14px;border-radius:var(--radius-sm);
  font-size:12px;font-family:var(--mono);font-weight:500;cursor:pointer;
  transition:all .15s;text-transform:lowercase;
}
.filter-btn:hover{border-color:var(--border3);color:var(--text2);background:var(--surface3)}
.filter-btn.active{
  background:rgba(77,158,255,.1);border-color:rgba(77,158,255,.35);
  color:var(--accent);font-weight:600;
}
.fav-filter-btn{
  background:var(--surface2);border:1px solid var(--border);color:var(--muted);
  padding:7px 14px;border-radius:var(--radius-sm);font-size:12px;
  font-family:var(--mono);cursor:pointer;transition:all .15s;
}
.fav-filter-btn.active{
  background:rgba(255,180,67,.08);border-color:rgba(255,180,67,.3);color:var(--amber);
}
.status-filters{margin-top:0}
.status-filter-btn{
  background:var(--surface2);border:1px solid var(--border);
  color:var(--muted);padding:6px 12px;border-radius:var(--radius-sm);
  font-size:11px;font-family:var(--mono);font-weight:500;cursor:pointer;
  transition:all .15s;display:inline-flex;align-items:center;gap:6px;
}
.status-filter-btn:hover{border-color:var(--border3);color:var(--text2);background:var(--surface3)}
.status-filter-btn.active{
  background:var(--surface3);border-color:var(--border3);
  color:var(--text);font-weight:600;
}
.sf-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;display:inline-block}

/* ═══════════════════════════════════════════
   CARDS GRID
═══════════════════════════════════════════ */
.grid{
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(310px,1fr));
  gap:12px;list-style:none;margin-bottom:12px;
}

/* Skeleton */
.skeleton-card{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:20px;
  display:flex;flex-direction:column;gap:12px;
}
.skel{
  border-radius:var(--radius-xs);
  background:linear-gradient(90deg,var(--surface2) 0%,var(--surface3) 45%,var(--surface2) 80%);
  background-size:500px 100%;animation:shimmer 1.5s ease-in-out infinite;
}
@keyframes shimmer{0%{background-position:-500px 0}100%{background-position:500px 0}}
.skel-title{width:48%;height:14px}.skel-badge{width:72px;height:20px;border-radius:20px}
.skel-desc{width:82%}.skel-desc2{width:58%}

/* Card */
.card{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:18px 20px 16px;
  text-decoration:none;display:flex;flex-direction:column;gap:12px;
  transition:border-color .18s,transform .18s,box-shadow .18s;cursor:pointer;
  position:relative;overflow:hidden;
}
.card::before{
  content:'';position:absolute;inset:0;opacity:0;
  background:linear-gradient(135deg,rgba(77,158,255,.04),rgba(123,110,246,.04));
  transition:opacity .2s;pointer-events:none;
}
.card.safe:hover{
  border-color:rgba(77,158,255,.3);
  transform:translateY(-2px);
  box-shadow:0 8px 32px rgba(0,0,0,.3),var(--glow-accent);
}
.card.safe:hover::before{opacity:1}
.card.slow:hover{
  border-color:rgba(232,200,74,.3);
  transform:translateY(-2px);
  box-shadow:0 8px 32px rgba(0,0,0,.3);
}
.card.slow:hover::before{opacity:1}
.card.blocked,.card.vpn{cursor:default;opacity:.7}
.card.down{cursor:default;opacity:.6}
.card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
.card-title-row{display:flex;align-items:center;gap:10px;flex:1;min-width:0}
.site-icon{
  width:34px;height:34px;border-radius:8px;
  background:linear-gradient(135deg,var(--surface3),var(--surface4));
  border:1px solid var(--border2);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent);flex-shrink:0;
}
.site-name-wrap{min-width:0;flex:1}
.site-name{
  font-family:var(--mono);font-size:13px;font-weight:600;color:var(--text);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;line-height:1.3;
}
.site-url{
  font-family:var(--mono);font-size:10px;color:var(--muted);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px;
}
.site-desc{font-size:13px;color:var(--text2);line-height:1.6}
.card-tags{display:flex;gap:5px;flex-wrap:wrap}
.tag-chip{
  font-family:var(--mono);font-size:9px;font-weight:500;
  background:var(--surface3);border:1px solid var(--border2);
  color:var(--muted);padding:3px 8px;border-radius:20px;
  text-transform:lowercase;
}
.badge-group{display:flex;align-items:center;gap:5px;flex-shrink:0}
.badge{
  display:inline-flex;align-items:center;gap:4px;
  padding:3px 9px;border-radius:20px;
  font-family:var(--mono);font-size:9px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;
}
.badge.safe{background:var(--safe-bg);border:1px solid var(--safe-border);color:var(--safe)}
.badge.blocked{background:var(--block-bg);border:1px solid var(--block-border);color:var(--block)}
.badge.vpn{background:var(--block-bg);border:1px solid var(--block-border);color:var(--block)}
.badge.down{background:var(--down-bg);border:1px solid var(--down-border);color:var(--down)}
.badge.slow{background:var(--slow-bg);border:1px solid var(--slow-border);color:var(--slow)}
.badge.checking{background:var(--check-bg);border:1px solid var(--check-border);color:var(--check)}
.dot{width:5px;height:5px;border-radius:50%;flex-shrink:0}
.dot.safe{background:var(--safe)}.dot.blocked,.dot.vpn{background:var(--block)}
.dot.down{background:var(--down)}.dot.slow{background:var(--slow)}
.dot.checking{background:var(--check);animation:pulse 1.6s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.2}}
.ping-ms{
  font-family:var(--mono);font-size:9px;color:var(--muted);
  background:var(--surface3);border:1px solid var(--border);
  padding:2px 6px;border-radius:var(--radius-xs);
}
.card-actions{
  display:flex;gap:5px;
  padding-top:12px;border-top:1px solid var(--border);
}
.action-btn{
  background:transparent;border:1px solid var(--border);color:var(--muted);
  padding:5px 11px;border-radius:var(--radius-xs);font-size:11px;
  font-family:var(--mono);font-weight:500;cursor:pointer;
  display:inline-flex;align-items:center;gap:4px;transition:all .15s;
}
.action-btn:hover{border-color:var(--border3);color:var(--text2);background:var(--surface2)}
.action-btn.fav-btn.active{
  background:rgba(255,180,67,.08);border-color:rgba(255,180,67,.28);color:var(--amber);
}
.copy-btn.copied{background:var(--safe-bg);border-color:var(--safe-border);color:var(--safe)}
.vpn-hint{
  background:var(--block-bg);border:1px solid var(--block-border);
  border-radius:var(--radius-sm);padding:9px 13px;
  font-size:12px;color:var(--block);line-height:1.5;
}
.down-hint{
  background:var(--down-bg);border:1px solid var(--down-border);
  border-radius:var(--radius-sm);padding:9px 13px;
  font-size:12px;color:var(--down);line-height:1.5;
}
.slow-hint{
  background:var(--slow-bg);border:1px solid var(--slow-border);
  border-radius:var(--radius-sm);padding:9px 13px;
  font-size:12px;color:var(--slow);line-height:1.5;
}

/* Empty state */
.empty{
  text-align:center;padding:64px 24px;color:var(--muted);
  font-size:14px;display:none;
  background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);
}
.empty-icon{font-size:32px;margin-bottom:12px;opacity:.4}
.empty p{font-family:var(--mono);font-size:12px;margin-top:4px}

/* Toast */
.toast{
  position:fixed;bottom:28px;left:50%;
  transform:translateX(-50%) translateY(80px);
  background:var(--surface3);color:var(--text);
  padding:10px 20px;border-radius:var(--radius-sm);
  font-family:var(--mono);font-size:12px;
  box-shadow:0 8px 32px rgba(0,0,0,.5);z-index:9999;
  transition:transform .28s cubic-bezier(.34,1.56,.64,1),opacity .25s;opacity:0;
  border:1px solid var(--border2);white-space:nowrap;
}
.toast.show{transform:translateX(-50%) translateY(0);opacity:1}

/* ═══════════════════════════════════════════
   FEATURES / ABOUT SECTION
═══════════════════════════════════════════ */
.features{
  margin-top:48px;padding:40px 0;
  border-top:1px solid var(--border);border-bottom:1px solid var(--border);
}
.features-title{
  font-size:13px;font-weight:600;color:var(--muted);
  text-transform:uppercase;letter-spacing:.1em;margin-bottom:28px;
  font-family:var(--mono);display:flex;align-items:center;gap:10px;
}
.features-title::after{content:'';flex:1;height:1px;background:var(--border)}
.features-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;
}
.feature-item{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:20px;
  transition:border-color .2s,background .2s;
}
.feature-item:hover{border-color:var(--border2);background:var(--surface2)}
.feature-icon{
  width:36px;height:36px;border-radius:8px;
  background:linear-gradient(135deg,rgba(77,158,255,.12),rgba(123,110,246,.12));
  border:1px solid rgba(77,158,255,.18);
  display:flex;align-items:center;justify-content:center;
  margin-bottom:12px;color:var(--accent);
}
.feature-name{font-size:13px;font-weight:600;color:var(--text);margin-bottom:5px}
.feature-desc{font-size:12px;color:var(--text2);line-height:1.6}

/* ═══════════════════════════════════════════
   FOOTER
═══════════════════════════════════════════ */
footer{
  padding:36px 0 32px;
  display:flex;align-items:flex-start;justify-content:space-between;
  border-top:1px solid var(--border);margin-top:48px;gap:24px;flex-wrap:wrap;
}
.footer-brand{font-family:var(--mono);font-size:13px;font-weight:600;color:var(--text2);letter-spacing:.05em}
.footer-tagline{font-family:var(--sans);font-size:12px;color:var(--muted);margin-top:4px;max-width:280px;line-height:1.5}
.footer-links{display:flex;gap:18px;margin-top:12px;list-style:none;flex-wrap:wrap}
.footer-links a{font-family:var(--mono);font-size:11px;color:var(--muted);text-decoration:none;transition:color .15s}
.footer-links a:hover{color:var(--text2)}
.footer-right{display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.footer-actions{display:flex;gap:8px;align-items:center}
.footer-btn{
  background:transparent;border:1px solid var(--border2);color:var(--muted);
  padding:8px 16px;border-radius:var(--radius-sm);
  font-family:var(--mono);font-size:11px;font-weight:500;cursor:pointer;
  display:inline-flex;align-items:center;gap:6px;transition:all .15s;
}
.footer-btn:hover{border-color:var(--border3);color:var(--text2);background:var(--surface2)}
.footer-btn.green:hover{border-color:var(--safe-border);color:var(--safe);background:var(--safe-bg)}
.footer-btn.blue:hover{border-color:rgba(77,158,255,.35);color:var(--accent);background:rgba(77,158,255,.07)}
.footer-copy{font-family:var(--mono);font-size:10px;color:var(--muted2)}

/* ═══════════════════════════════════════════
   ARTICLE SECTION
═══════════════════════════════════════════ */
.article-section{
  margin-top:52px;padding:44px 0;
  border-top:1px solid var(--border);
}
.article-label{
  display:inline-flex;align-items:center;gap:7px;
  font-family:var(--mono);font-size:10px;font-weight:600;
  color:var(--accent);text-transform:uppercase;letter-spacing:.1em;
  margin-bottom:16px;
}
.article-label::before{
  content:'';width:20px;height:2px;
  background:linear-gradient(90deg,var(--accent),var(--accent2));
  border-radius:2px;
}
.article-title{
  font-family:var(--sans);font-size:clamp(20px,3.5vw,28px);font-weight:600;
  color:var(--text);line-height:1.25;letter-spacing:-.02em;margin-bottom:24px;
  max-width:760px;
}
.article-body{
  max-width:760px;display:grid;gap:0;
}
.article-body p{
  font-size:15px;color:var(--text2);line-height:1.8;margin-bottom:16px;
}
.article-body strong{color:var(--text);font-weight:600}
.article-body h3{
  font-family:var(--sans);font-size:16px;font-weight:600;
  color:var(--text);margin:24px 0 10px;
  padding-left:12px;border-left:2px solid var(--accent);
}
.article-card{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:32px 36px;
  position:relative;overflow:hidden;
}
.article-card::after{
  content:'';position:absolute;top:0;right:0;
  width:200px;height:200px;
  background:radial-gradient(circle at top right,rgba(77,158,255,.06),transparent 60%);
  pointer-events:none;
}
@media(max-width:640px){
  .article-card{padding:24px 20px}
}

/* ═══════════════════════════════════════════
   FAQ SECTION
═══════════════════════════════════════════ */
.faq-section{
  margin-top:52px;padding:44px 0;
  border-top:1px solid var(--border);
}
.faq-header{
  display:flex;align-items:flex-start;justify-content:space-between;
  gap:24px;margin-bottom:32px;flex-wrap:wrap;
}
.faq-title-wrap{}
.faq-label{
  display:inline-flex;align-items:center;gap:7px;
  font-family:var(--mono);font-size:10px;font-weight:600;
  color:var(--accent2);text-transform:uppercase;letter-spacing:.1em;
  margin-bottom:10px;
}
.faq-label::before{
  content:'';width:20px;height:2px;
  background:linear-gradient(90deg,var(--accent2),var(--accent));
  border-radius:2px;
}
.faq-title{
  font-family:var(--sans);font-size:clamp(18px,3vw,24px);font-weight:600;
  color:var(--text);line-height:1.25;letter-spacing:-.02em;
}
.faq-count{
  font-family:var(--mono);font-size:11px;color:var(--muted);
  background:var(--surface2);border:1px solid var(--border);
  padding:4px 10px;border-radius:20px;align-self:flex-start;margin-top:4px;
  white-space:nowrap;
}
.faq-list{display:grid;gap:8px;max-width:840px}
.faq-item{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);overflow:hidden;
  transition:border-color .2s;
}
.faq-item:hover{border-color:var(--border2)}
.faq-item.open{border-color:rgba(77,158,255,.25);background:var(--surface)}
.faq-q{
  width:100%;background:transparent;border:none;
  display:flex;align-items:center;justify-content:space-between;
  gap:12px;padding:18px 20px;cursor:pointer;text-align:left;
}
.faq-q-text{
  font-family:var(--sans);font-size:14px;font-weight:600;
  color:var(--text);line-height:1.4;
}
.faq-item.open .faq-q-text{color:var(--accent)}
.faq-chevron{
  flex-shrink:0;width:20px;height:20px;border-radius:50%;
  background:var(--surface3);border:1px solid var(--border);
  display:flex;align-items:center;justify-content:center;
  color:var(--muted);transition:transform .25s,background .2s,color .2s;
}
.faq-item.open .faq-chevron{
  transform:rotate(180deg);
  background:rgba(77,158,255,.1);border-color:rgba(77,158,255,.3);color:var(--accent);
}
.faq-a{
  display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s ease;
}
.faq-item.open .faq-a{grid-template-rows:1fr}
.faq-a-inner{
  overflow:hidden;
  font-size:13.5px;color:var(--text2);line-height:1.75;
  padding:0 20px;border-top:0px solid var(--border);
  transition:padding .28s ease,border-top-width .28s;
}
.faq-item.open .faq-a-inner{padding:0 20px 18px;border-top:1px solid var(--border)}
@media(max-width:640px){
  .faq-q{padding:14px 16px}
  .faq-item.open .faq-a-inner{padding:0 16px 16px}
}

/* ═══════════════════════════════════════════
   RESPONSIVE
═══════════════════════════════════════════ */
@media(max-width:768px){
  .site-header{padding:24px 0 0}
  .hero{padding:36px 0 32px}
  .hero-title{font-size:clamp(24px,6vw,36px)}
  .statsbar{grid-template-columns:repeat(3,1fr)}
  .stat+.stat{border-left:none}
  .stat:nth-child(3n+1){border-right:none}
  .stat:nth-child(3n+2){border-left:1px solid var(--border);border-right:1px solid var(--border)}
  .stat:nth-child(-n+3){border-bottom:1px solid var(--border)}
  .grid{grid-template-columns:1fr}
  .features-grid{grid-template-columns:1fr 1fr}
  footer{flex-direction:column}
  .footer-right{align-items:flex-start}
}
@media(max-width:480px){
  .hero-actions{flex-direction:column;align-items:flex-start}
  .cta-primary,.cta-secondary{width:100%;justify-content:center}
  .features-grid{grid-template-columns:1fr}
  .toolbar{flex-direction:column}
  .search-wrap{min-width:100%}
}
</style>
</head>
<body>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<div class="wrap">

  <!-- ── HEADER ── -->
  <header class="site-header">
    <a href="${escapeHtml(siteUrl)}/" class="brand-lockup" aria-label="${escapeHtml(brand + tld)} - Beranda">
      <div class="brand-icon" aria-hidden="true">${escapeHtml(brand.slice(0,2))}</div>
      <div class="brand-text">
        <span class="brand-name">${escapeHtml(brand)}<span>${escapeHtml(tld)}</span></span>
        <span class="brand-sub">Domain Directory</span>
      </div>
    </a>
    <nav class="header-nav" aria-label="Navigasi utama">
      <a href="${escapeHtml(siteUrl)}/api/domains" class="nav-btn" target="_blank" rel="noopener">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 4h12M2 8h8M2 12h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        API
      </a>
      <button class="nav-btn primary" id="theme-btn" aria-label="Ganti tema tampilan">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" id="theme-icon" aria-hidden="true"><path d="M8 2v1M8 13v1M2 8H1M15 8h-1M4.2 4.2l-.7-.7M12.5 12.5l-.7-.7M4.2 11.8l-.7.7M12.5 3.5l-.7.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.5"/></svg>
        <span id="theme-label">Light</span>
      </button>
    </nav>
  </header>

  <!-- ── HERO ── -->
  <main>
    <section class="hero" aria-labelledby="hero-heading">
      <div class="hero-badge" aria-label="Status layanan aktif">
        <span class="hero-badge-dot" aria-hidden="true"></span>
        Live Status Checker
      </div>
      <h1 class="hero-title" id="hero-heading">
        Direktori Domain Viral<br><span class="hl">Terpercaya Indonesia</span>
      </h1>
      <p class="hero-desc">
        Temukan dan akses semua situs pilihan dari satu tempat. Dilengkapi pengecekan status real-time, filter kategori, dan pembaruan harian — langsung dari browser kamu.
      </p>
      <div class="hero-actions">
        <a href="#domain-list" class="cta-primary" aria-label="Lihat semua domain">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Lihat Semua Domain
        </a>
        <button class="cta-secondary" onclick="recheckAll()" aria-label="Cek ulang status semua domain">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8a6 6 0 1 1 1 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M2 12V8h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Cek Status
        </button>
      </div>
      <div class="hero-meta" role="list">
        <div class="hero-meta-item" role="listitem">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M5 7h6M5 10h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <strong>${domains.length}</strong> domain terdaftar
        </div>
        <div class="hero-meta-item" role="listitem">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2z" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v3l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          Update harian
        </div>
        <div class="hero-meta-item" role="listitem">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M12 2H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z" stroke="currentColor" stroke-width="1.5"/><path d="M6 8l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Status real-time
        </div>
        <div class="hero-meta-item" role="listitem">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M6 8h4M8 6v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <strong>${tags.length}</strong> kategori
        </div>
      </div>
    </section>

    <!-- ── STATS ── -->
    <section class="statsbar" aria-label="Statistik domain" id="statsbar">
      <div class="stat">
        <span class="stat-num" id="s-total" aria-label="Total domain">—</span>
        <span class="stat-label">Total Domain</span>
      </div>
      <div class="stat">
        <span class="stat-num g" id="s-safe" aria-label="Domain online">—</span>
        <span class="stat-label">Online</span>
      </div>
      <div class="stat">
        <span class="stat-num" style="color:var(--slow)" id="s-slow" aria-label="Domain lambat">—</span>
        <span class="stat-label">Lambat</span>
      </div>
      <div class="stat">
        <span class="stat-num r" id="s-vpn" aria-label="Domain diblokir">—</span>
        <span class="stat-label">Diblokir ISP</span>
      </div>
      <div class="stat">
        <span class="stat-num" style="color:var(--down)" id="s-down" aria-label="Domain offline">—</span>
        <span class="stat-label">Offline</span>
      </div>
      <div class="stat">
        <span class="stat-num c" id="s-check" aria-label="Domain sedang dicek">—</span>
        <span class="stat-label">Sedang Dicek</span>
      </div>
    </section>

    <!-- ── DOMAIN LIST ── -->
    <div id="domain-list">
      <div class="section-header">
        <h2 class="section-title">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="2" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="2" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.4"/><rect x="9" y="9" width="5" height="5" rx="1" stroke="currentColor" stroke-width="1.4"/></svg>
          Daftar Domain
          <span class="section-count" id="visible-count">${domains.length}</span>
        </h2>
        <span class="hero-meta-item" style="font-size:11px">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v1M8 13v1M2 8H1M15 8h-1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.5"/></svg>
          Dicek: <strong id="last-checked" aria-live="polite">--:--</strong>
        </span>
      </div>

      <div class="toolbar" role="search" aria-label="Cari dan filter domain">
        <div class="search-wrap">
          <svg class="search-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5"/><path d="M11 11l3.5 3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          <input type="search" id="search-input" placeholder="Cari nama atau domain..." autocomplete="off" aria-label="Cari domain">
        </div>
        <div class="filters" role="group" aria-label="Filter berdasarkan kategori">
          <button class="filter-btn active" data-tag="all" aria-pressed="true">Semua</button>
          ${tags.map(t => `<button class="filter-btn" data-tag="${escapeHtml(t)}" aria-pressed="false">${escapeHtml(t)}</button>`).join('')}
          <button class="fav-filter-btn" id="fav-filter-btn" aria-pressed="false" title="Tampilkan favorit saja">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.5l-3.6 1.9.7-4L2.2 6.7l4-.6L8 2.5z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
            Favorit
          </button>
        </div>
        <div class="filters status-filters" role="group" aria-label="Filter berdasarkan status">
          <button class="status-filter-btn active" data-status="all" aria-pressed="true">
            <span class="sf-dot" style="background:var(--muted)"></span>Semua Status
          </button>
          <button class="status-filter-btn" data-status="safe" aria-pressed="false">
            <span class="sf-dot" style="background:var(--safe)"></span>Online
          </button>
          <button class="status-filter-btn" data-status="slow" aria-pressed="false">
            <span class="sf-dot" style="background:var(--slow)"></span>Lambat
          </button>
          <button class="status-filter-btn" data-status="blocked" aria-pressed="false">
            <span class="sf-dot" style="background:var(--block)"></span>Diblokir
          </button>
          <button class="status-filter-btn" data-status="down" aria-pressed="false">
            <span class="sf-dot" style="background:var(--down)"></span>Offline
          </button>
        </div>
      </div>

      <ul class="grid" id="grid" aria-live="polite" aria-label="Daftar domain"></ul>
      <div class="empty" id="empty" role="status" aria-live="polite">
        <div class="empty-icon" aria-hidden="true">◎</div>
        <strong>Tidak ada domain ditemukan</strong>
        <p>Coba kata kunci lain atau reset filter</p>
      </div>
    </div>

    <!-- ── FEATURES ── -->
    <section class="features" aria-labelledby="features-title">
      <h2 class="features-title" id="features-title">Kenapa Viralin</h2>
      <div class="features-grid">
        <div class="feature-item">
          <div class="feature-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2z" stroke="currentColor" stroke-width="1.4"/><path d="M8 5v3l2 2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          </div>
          <div class="feature-name">Status Real-time</div>
          <div class="feature-desc">Cek aksesibilitas setiap domain langsung dari browser kamu, tanpa server perantara.</div>
        </div>
        <div class="feature-item">
          <div class="feature-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 4h10M5 8h6M4 12h8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          </div>
          <div class="feature-name">Filter Kategori</div>
          <div class="feature-desc">Temukan domain yang kamu cari dengan cepat melalui filter kategori dan pencarian teks.</div>
        </div>
        <div class="feature-item">
          <div class="feature-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2.5l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.5l-3.6 1.9.7-4L2.2 6.7l4-.6L8 2.5z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
          </div>
          <div class="feature-name">Favorit &amp; Copy</div>
          <div class="feature-desc">Simpan domain favorit kamu dan salin link dengan satu klik, tersimpan di browser.</div>
        </div>
        <div class="feature-item">
          <div class="feature-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M2 8h8M2 12h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
          </div>
          <div class="feature-name">API Terbuka</div>
          <div class="feature-desc">Akses data domain via REST API. Cocok untuk integrasi aplikasi dan pengembang.</div>
        </div>
      </div>
    </section>

    ${articleEnabled ? `<!-- ── ARTICLE ── -->
    <section class="article-section" aria-labelledby="article-heading" id="tentang">
      <div class="article-card">
        <div class="article-label">Tentang</div>
        <h2 class="article-title" id="article-heading">${escapeHtml(articleTitle)}</h2>
        <div class="article-body">
          ${articleContent}
        </div>
      </div>
    </section>` : ''}

    ${faqEnabled && faqItems.length ? `<!-- ── FAQ ── -->
    <section class="faq-section" aria-labelledby="faq-heading" id="faq">
      <div class="faq-header">
        <div class="faq-title-wrap">
          <div class="faq-label">FAQ</div>
          <h2 class="faq-title" id="faq-heading">Pertanyaan yang Sering Diajukan</h2>
        </div>
        <span class="faq-count">${faqItems.length} pertanyaan</span>
      </div>
      <div class="faq-list" role="list">
        ${faqItems.map((item, i) => `<div class="faq-item" role="listitem" id="faq-${i}">
          <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}" onclick="toggleFaq(${i})">
            <span class="faq-q-text">${escapeHtml(item.q)}</span>
            <span class="faq-chevron" aria-hidden="true">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
          </button>
          <div class="faq-a" id="faq-a-${i}" role="region">
            <div class="faq-a-inner">${escapeHtml(item.a)}</div>
          </div>
        </div>`).join('')}
      </div>
    </section>` : ''}
  </main>

  <!-- ── FOOTER ── -->
  <footer aria-label="Footer situs">
    <div class="footer-left">
      <div class="footer-brand">${escapeHtml(brand + tld)}</div>
      <div class="footer-tagline">${escapeHtml(tagline)}. Status domain dicek langsung dari browser pengguna.</div>
      <ul class="footer-links" aria-label="Tautan situs">
        <li><a href="${escapeHtml(siteUrl)}/">Beranda</a></li>
        <li><a href="${escapeHtml(siteUrl)}/#tentang">Tentang</a></li>
        <li><a href="${escapeHtml(siteUrl)}/#faq">FAQ</a></li>
        <li><a href="${escapeHtml(siteUrl)}/api/domains">API</a></li>
        <li><a href="${escapeHtml(siteUrl)}/sitemap.xml">Sitemap</a></li>
        <li><a href="${escapeHtml(siteUrl)}/health">Health</a></li>
      </ul>
    </div>
    <div class="footer-right">
      <div class="footer-actions">
        <button class="footer-btn blue" onclick="sharePortal()" aria-label="Bagikan portal ini">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="12" cy="4" r="2" stroke="currentColor" stroke-width="1.4"/><circle cx="4" cy="8" r="2" stroke="currentColor" stroke-width="1.4"/><circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M6 9l4 2M6 7l4-2" stroke="currentColor" stroke-width="1.4"/></svg>
          Bagikan
        </button>
        <button class="footer-btn green" onclick="recheckAll()" aria-label="Cek ulang semua domain">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8a6 6 0 1 1 1 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M2 12V8h4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          Recheck
        </button>
      </div>
      <div class="footer-copy">&copy; ${new Date().getFullYear()} ${escapeHtml(brand + tld)} &mdash; v10.0</div>
    </div>
  </footer>
</div>

<script>
const DOMAINS=${domainsJson};
const ALL_TAGS=${tagsJson};
const TIMEOUT=${timeout};
const SITE_URL='${escapeHtml(siteUrl)}';
let checkState={},favorites=new Set(),activeTag='all',activeStatus='all',showFavOnly=false,searchQuery='';

/* ── Prefs ── */
function loadPrefs(){
  try{const f=localStorage.getItem('viralin_favs');if(f)favorites=new Set(JSON.parse(f));}catch(e){}
  try{const t=localStorage.getItem('viralin_theme');if(t==='light')enableLight();}catch(e){}
}
function saveFavs(){try{localStorage.setItem('viralin_favs',JSON.stringify([...favorites]));}catch(e){}}
function enableLight(){
  document.body.classList.add('light');
  document.getElementById('theme-label').textContent='Dark';
  document.getElementById('meta-theme').content='#f0f4fb';
}
function enableDark(){
  document.body.classList.remove('light');
  document.getElementById('theme-label').textContent='Light';
  document.getElementById('meta-theme').content='${escapeHtml(themeColor)}';
}
document.getElementById('theme-btn').addEventListener('click',()=>{
  const isLight=document.body.classList.toggle('light');
  if(isLight){enableLight();try{localStorage.setItem('viralin_theme','light');}catch(e){}}
  else{enableDark();try{localStorage.setItem('viralin_theme','dark');}catch(e){}}
});

/* ── Toast ── */
let toastTimer;
function showToast(msg,duration=2200){
  const t=document.getElementById('toast');
  t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),duration);
}

/* ── Utils ── */
function getHostname(d){return d.host||d.name;}
function escHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function isVisible(d,idx){
  if(showFavOnly&&!favorites.has(idx))return false;
  if(activeTag!=='all'&&!(d.tags||[]).includes(activeTag))return false;
  if(activeStatus!=='all'){
    const st=(checkState[idx]||{}).status||'checking';
    if(activeStatus==='blocked'&&st!=='blocked'&&st!=='vpn')return false;
    else if(activeStatus!=='blocked'&&st!==activeStatus)return false;
  }
  if(searchQuery){const q=searchQuery.toLowerCase();if(!d.name.toLowerCase().includes(q)&&!getHostname(d).toLowerCase().includes(q)&&!(d.desc||'').toLowerCase().includes(q))return false;}
  return true;
}

/* ── Token-based navigation ── */
// Fetch a signed token from server, then redirect via /go/<token>
// URL asli tidak pernah ada di client — hanya idx yang dipakai
async function openDomain(idx){
  const btn=document.querySelector('[data-idx="'+idx+'"] .open-btn');
  if(btn){btn.textContent='⏳';btn.disabled=true;}
  try{
    const r=await fetch('/api/token',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({idx}),
    });
    if(!r.ok)throw new Error('token_fail');
    const{token}=await r.json();
    window.open('/go/'+token,'_blank','noopener,noreferrer');
  }catch{
    showToast('Gagal membuka link — coba lagi');
  }finally{
    if(btn){btn.textContent='Buka';btn.disabled=false;}
  }
}

/* ── Skeleton ── */
function buildSkeleton(){
  return '<li><div class="skeleton-card"><div style="display:flex;gap:10px;align-items:center"><div class="skel" style="width:34px;height:34px;border-radius:8px;flex-shrink:0"></div><div style="flex:1"><div class="skel skel-title" style="margin-bottom:5px"></div><div class="skel" style="width:60%;height:10px"></div></div></div><div class="skel skel-badge" style="margin-top:4px"></div><div class="skel skel-desc" style="margin-top:2px"></div><div class="skel skel-desc2"></div><div style="margin-top:8px;display:flex;gap:5px"><div class="skel" style="width:52px;height:26px;border-radius:4px"></div><div class="skel" style="width:52px;height:26px;border-radius:4px"></div></div></div></li>';
}

/* ── Card Builder ── */
function buildCard(d,idx){
  const s=checkState[idx]||{status:'checking'};
  const st=s.status;
  const isAccessible=(st==='safe'||st==='slow');
  const isFav=favorites.has(idx);
  const hostname=getHostname(d);
  const initials=d.name.replace(/[^a-zA-Z0-9 ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('')||d.name[0].toUpperCase();
  const labelMap={safe:'Online',blocked:'Blokir ISP',vpn:'Blokir ISP',down:'Offline',slow:'Lambat',checking:'Cek...'};
  const badge='<span class="badge '+st+'"><span class="dot '+st+'"></span>'+(labelMap[st]||'Cek...')+'</span>';
  const pingStr=s.ms?'<span class="ping-ms">'+s.ms+'ms</span>':'';

  // Hint messages per status
  let hintHtml='';
  if(st==='blocked'||st==='vpn'){
    const msg=s.detail||'Diblokir ISP — aktifkan VPN untuk mengakses situs ini.';
    hintHtml='<p class="vpn-hint">🚫 '+escHtml(msg)+'</p>';
  } else if(st==='down'){
    const msg=s.detail||'Server tidak merespons — situs mungkin sedang offline.';
    hintHtml='<p class="down-hint">⚠️ '+escHtml(msg)+'</p>';
  } else if(st==='slow'){
    const msg=s.detail||'Situs dapat diakses tapi lambat — mungkin sedang throttled.';
    hintHtml='<p class="slow-hint">🐢 '+escHtml(msg)+'</p>';
  }

  const tagsHtml=d.tags&&d.tags.length?'<div class="card-tags">'+d.tags.map(t=>'<span class="tag-chip">'+escHtml(t)+'</span>').join('')+'</div>':'';
  const favLabel=isFav?'Unfav':'Fav';

  // "Buka" button — triggers token fetch, no URL in DOM
  const openBtn=isAccessible
    ?'<button class="action-btn open-btn" onclick="event.stopPropagation();openDomain('+idx+')" aria-label="Buka '+escHtml(d.name)+'">Buka</button>'
    :'<button class="action-btn open-btn" disabled aria-label="Tidak dapat diakses" style="opacity:.4;cursor:not-allowed">Buka</button>';

  const actions='<div class="card-actions">'
    +openBtn
    +'<button class="action-btn fav-btn'+(isFav?' active':'')+'" onclick="event.stopPropagation();toggleFav('+idx+')" aria-label="'+(isFav?'Hapus dari':'Tambah ke')+' favorit">'+favLabel+'</button>'
    +'<button class="action-btn" onclick="event.stopPropagation();shareItem('+idx+')" aria-label="Bagikan">Bagikan</button>'
    +'</div>';

  // Card is always a <div> — no <a href> anywhere, URL never in DOM
  return'<li data-idx="'+idx+'"><div class="card '+st+(isAccessible?' clickable':'')+'" '+(isAccessible?'onclick="openDomain('+idx+')" role="button" tabindex="0" aria-label="Buka '+escHtml(d.name)+'"':'')+'>'
    +'<div class="card-top"><div class="card-title-row"><div class="site-icon" aria-hidden="true">'+escHtml(initials)+'</div><div class="site-name-wrap"><span class="site-name">'+escHtml(d.name)+'</span><span class="site-url">'+escHtml(hostname)+'</span></div></div><div class="badge-group">'+badge+pingStr+'</div></div>'
    +(d.desc?'<p class="site-desc">'+escHtml(d.desc)+'</p>':'')
    +tagsHtml+hintHtml+actions+'</div></li>';
}

/* ── Render ── */
function renderAll(skeleton){
  const g=document.getElementById('grid');
  if(skeleton){g.innerHTML=DOMAINS.map(()=>buildSkeleton()).join('');return;}
  g.innerHTML=DOMAINS.map((d,i)=>buildCard(d,i)).join('');
  updateEmpty();updateStats();
}
function updateCard(idx){
  const li=document.querySelector('[data-idx="'+idx+'"]');
  if(li){
    const tmp=document.createElement('ul');
    tmp.innerHTML=buildCard(DOMAINS[idx],idx);
    const newLi=tmp.firstChild;
    // Re-apply current filter visibility before inserting
    newLi.style.display=isVisible(DOMAINS[idx],idx)?'':'none';
    li.replaceWith(newLi);
  }
  updateEmpty();updateStats();
}
function updateEmpty(){
  const vis=document.querySelectorAll('#grid>li:not([style*="display:none"])').length;
  document.getElementById('empty').style.display=vis?'none':'block';
  const vc=document.getElementById('visible-count');
  if(vc)vc.textContent=vis;
}
function updateStats(){
  const vals=Object.values(checkState);
  document.getElementById('s-total').textContent=DOMAINS.length;
  document.getElementById('s-safe').textContent=vals.filter(v=>v.status==='safe').length;
  document.getElementById('s-slow').textContent=vals.filter(v=>v.status==='slow').length;
  document.getElementById('s-vpn').textContent=vals.filter(v=>v.status==='blocked'||v.status==='vpn').length;
  document.getElementById('s-down').textContent=vals.filter(v=>v.status==='down').length;
  document.getElementById('s-check').textContent=vals.filter(v=>v.status==='checking').length;
}
function updateLastChecked(){
  const el=document.getElementById('last-checked');
  if(el){const d=new Date();el.textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
}
function applyFilters(){
  DOMAINS.forEach((d,i)=>{
    const li=document.querySelector('[data-idx="'+i+'"]');
    if(li)li.style.display=isVisible(d,i)?'':'none';
  });
  updateEmpty();
}

/* ── Events ── */
document.getElementById('search-input').addEventListener('input',function(e){
  searchQuery=e.target.value.trim();applyFilters();
});
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
    this.classList.add('active');this.setAttribute('aria-pressed','true');
    activeTag=this.dataset.tag;applyFilters();
  });
});
document.querySelectorAll('.status-filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.status-filter-btn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
    this.classList.add('active');this.setAttribute('aria-pressed','true');
    activeStatus=this.dataset.status;applyFilters();
  });
});
document.getElementById('fav-filter-btn').addEventListener('click',function(){
  showFavOnly=!showFavOnly;
  this.classList.toggle('active',showFavOnly);
  this.setAttribute('aria-pressed',showFavOnly);
  applyFilters();
});

/* ── Actions ── */
function toggleFav(idx){
  if(favorites.has(idx)){favorites.delete(idx);showToast('Dihapus dari favorit');}
  else{favorites.add(idx);showToast('Ditambahkan ke favorit');}
  saveFavs();updateCard(idx);
}
// copyLink: salin shortlink /go/<token> bukan URL asli
async function copyLink(idx){
  try{
    const r=await fetch('/api/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idx})});
    if(!r.ok)throw new Error();
    const{token}=await r.json();
    const link=SITE_URL+'/go/'+token;
    const btn=document.querySelector('[data-idx="'+idx+'"] .copy-btn');
    const fallback=()=>{const ta=document.createElement('textarea');ta.value=link;document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);showToast('Link disalin!');};
    if(navigator.clipboard){
      navigator.clipboard.writeText(link).then(()=>{
        showToast('Link disalin! (berlaku 1 jam)');
        if(btn){btn.classList.add('copied');setTimeout(()=>btn.classList.remove('copied'),1800);}
      }).catch(fallback);
    }else{fallback();}
  }catch{showToast('Gagal menyalin link');}
}
async function shareItem(idx){
  const d=DOMAINS[idx];
  try{
    const r=await fetch('/api/token',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({idx})});
    if(!r.ok)throw new Error();
    const{token}=await r.json();
    const link=SITE_URL+'/go/'+token;
    if(navigator.share)navigator.share({title:d.name,text:d.desc,url:link}).catch(()=>{});
    else navigator.clipboard.writeText(link).then(()=>showToast('Link disalin!'));
  }catch{showToast('Gagal membagikan link');}
}
function sharePortal(){
  if(navigator.share)navigator.share({title:'${escapeHtml(brand + tld)}',text:'${escapeHtml(tagline)}',url:SITE_URL}).catch(()=>{});
  else navigator.clipboard.writeText(SITE_URL).then(()=>showToast('Link portal disalin!'));
}

/* ── Checker v3 — Server-first + Client-fallback hybrid ── *
 *
 * FLOW PER DOMAIN:
 *   Step 1 → POST /api/check (server-side dari Cloudflare edge, di luar ISP Indonesia)
 *            Ini paling akurat: fetch langsung + DNS-over-HTTPS probe
 *            Bisa bedakan: blocked vs down vs slow vs safe
 *   Step 2 → Jika /api/check gagal/timeout (misal worker error), fallback ke
 *            client-side: multi-path no-cors probe + image beacon
 *            Ini tetap berguna untuk konfirmasi dari sisi user
 *   Step 3 → Combine: jika server bilang "safe" tapi client timeout → "blocked"
 *            (server bisa akses tapi ISP user memblokir → ini yang paling penting!)
 *
 * STATUS AKHIR:
 *   safe    → server reachable + client reachable (benar-benar online)
 *   blocked → server reachable TAPI client timeout/fail (ISP blokir di sisi user)
 *             ATAU server deteksi DNS poisoning
 *   down    → server TIDAK reachable + client juga fail (server memang mati)
 *   slow    → reachable tapi lambat (> 4000ms dari server atau > 3500ms dari client)
 */

const ISP_REDIRECT_MAX_MS = 350;
const SLOW_THRESHOLD_MS   = 3500;
const SERVER_CHECK_TIMEOUT = 10000; // max tunggu /api/check
const CLIENT_TIMEOUT       = Math.min(TIMEOUT, 6000);

// ── Client-side probe (no-cors multi-path + image beacon) ──
// Dijalankan dari browser user, melewati ISP user → penting untuk deteksi blokir
async function clientProbe(baseUrl){
  function timedFetch(url, timeout, opts){
    const ctrl=new AbortController();
    const tid=setTimeout(()=>ctrl.abort(),timeout);
    const start=Date.now();
    return fetch(url,{...opts,cache:'no-store',signal:ctrl.signal})
      .then(()=>{clearTimeout(tid);return{ok:true,ms:Date.now()-start,aborted:false};})
      .catch(e=>{clearTimeout(tid);const ms=Date.now()-start;return{ok:false,ms,aborted:e.name==='AbortError'};});
  }

  function imageBeacon(url, timeout){
    return new Promise(resolve=>{
      const img=new Image();
      const t=Date.now();
      const done=ok=>{img.onload=img.onerror=null;resolve({ok,ms:Date.now()-t});};
      const tid=setTimeout(()=>done(false),timeout);
      img.onload=()=>{clearTimeout(tid);done(true);};
      img.onerror=()=>{clearTimeout(tid);done(false);};
      img.src=url+'?_='+Date.now();
    });
  }

  const paths=['/favicon.ico','/','/robots.txt'];
  const opts={method:'HEAD',mode:'no-cors'};
  const [r0,r1,r2,imgR]=await Promise.all([
    timedFetch(baseUrl+paths[0],CLIENT_TIMEOUT,opts),
    timedFetch(baseUrl+paths[1],CLIENT_TIMEOUT,opts),
    timedFetch(baseUrl+paths[2],CLIENT_TIMEOUT,opts),
    imageBeacon(baseUrl+'/favicon.ico',CLIENT_TIMEOUT),
  ]);
  const all=[r0,r1,r2];
  const successes=all.filter(r=>r.ok);
  const timeouts =all.filter(r=>!r.ok&&r.aborted);
  const fastFails=all.filter(r=>!r.ok&&!r.aborted&&r.ms<ISP_REDIRECT_MAX_MS);

  // Client result: reachable / blocked / down / slow / unknown
  let clientStatus='unknown', clientMs=null;
  if(successes.length>0||imgR.ok){
    clientMs=imgR.ok?imgR.ms:Math.min(...successes.map(r=>r.ms));
    clientStatus=clientMs>SLOW_THRESHOLD_MS?'slow':'reachable';
  } else if(timeouts.length>=1){
    clientStatus='timeout'; // strong ISP block signal
  } else if(fastFails.length===3&&fastFails.reduce((a,r)=>a+r.ms,0)/3<150){
    clientStatus='fast-fail'; // possible ISP redirect
  } else {
    clientStatus='down';
  }
  return{clientStatus,clientMs};
}

// ── Server-side probe via /api/check ──
// Kirim idx — server yang tahu URL aslinya. Client tidak perlu tahu.
async function serverProbe(idx){
  try{
    const ctrl=new AbortController();
    const tid=setTimeout(()=>ctrl.abort(),SERVER_CHECK_TIMEOUT);
    const r=await fetch('/api/check',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({idx}),
      signal:ctrl.signal,
    });
    clearTimeout(tid);
    if(!r.ok)return null;
    return await r.json();
  }catch{return null;}
}

// ── Main checker ──
async function checkOne(idx){
  const d=DOMAINS[idx];
  // d.url tidak ada di client — reconstruct probe URL dari host saja
  // /api/check menerima domain index, bukan URL (URL ada di server)
  const baseUrl='https://'+d.host;

  // Jalankan server probe dan client probe BERSAMAAN untuk hemat waktu
  const[serverResult, {clientStatus,clientMs}]=await Promise.all([
    serverProbe(idx),      // kirim idx, bukan URL
    clientProbe(baseUrl),
  ]);

  let status, ms=null, detail='';

  if(!serverResult||!serverResult.ok){
    // ── Server probe gagal (worker error/network) → full client fallback ──
    if(clientStatus==='reachable'||clientStatus==='slow'){
      status=clientStatus==='slow'?'slow':'safe';
      ms=clientMs;
      detail='Online (cek via browser)';
    } else if(clientStatus==='timeout'){
      status='blocked';
      detail='Timeout dari browser — kemungkinan diblokir ISP';
    } else if(clientStatus==='fast-fail'){
      status='blocked';
      detail='Kemungkinan diblokir ISP (redirect cepat terdeteksi)';
    } else {
      status='down';
      detail='Tidak dapat dijangkau';
    }
  } else {
    // ── Server probe berhasil → combine dengan client result ──
    const sv=serverResult.status; // safe/blocked/down/slow dari server

    if(sv==='blocked'){
      // Server sendiri bilang blocked (DNS poisoning) → pasti blocked
      status='blocked';
      detail=serverResult.detail||'Diblokir — DNS poisoning terdeteksi';
      ms=null;

    } else if(sv==='down'){
      // Server tidak bisa reach → server genuinely down
      // Client result tidak relevan (kalau client bisa reach, itu edge case CDN)
      if(clientStatus==='reachable'){
        // CDN masih hidup (misal Cloudflare 200 dari cache) — tandai slow/safe
        status='safe';
        ms=clientMs;
        detail='Server down tapi CDN masih aktif — mungkin cached';
      } else {
        status='down';
        detail=serverResult.detail||'Server tidak dapat dijangkau';
      }

    } else if(sv==='safe'||sv==='slow'){
      // Server bisa reach domain — sekarang cek apakah CLIENT juga bisa
      // Inilah inti deteksi blokir ISP: server bisa, tapi user tidak bisa
      ms=serverResult.latencyMs||clientMs;

      if(clientStatus==='reachable'||clientStatus==='slow'){
        // Keduanya bisa → benar-benar online
        const finalMs=clientMs||serverResult.latencyMs;
        status=finalMs&&finalMs>SLOW_THRESHOLD_MS?'slow':'safe';
        ms=finalMs;
        detail=status==='slow'
          ?'Lambat ('+finalMs+'ms) — kemungkinan throttling ISP'
          :'Online — dapat diakses dari jaringan Anda';

      } else if(clientStatus==='timeout'){
        // Server bisa reach, tapi client timeout → ISP memblokir di sisi user
        status='blocked';
        ms=null;
        detail='Diblokir ISP — server aktif tapi ISP Anda memblokir akses (packet drop)';

      } else if(clientStatus==='fast-fail'){
        // Server bisa, client fast-fail → ISP redirect ke halaman blokir
        status='blocked';
        ms=null;
        detail='Diblokir ISP — terdeteksi redirect ke halaman blokir Kominfo';

      } else if(clientStatus==='down'){
        // Server bisa reach tapi client tidak bisa → paling mungkin ISP block
        status='blocked';
        ms=null;
        detail='Kemungkinan diblokir ISP — server aktif tapi tidak dapat diakses dari browser';

      } else {
        // clientStatus==='unknown' → tidak ada sinyal jelas dari client
        // Percayai server result
        status=sv==='slow'?'slow':'safe';
        ms=serverResult.latencyMs;
        detail=serverResult.detail||'Online (konfirmasi dari server edge)';
      }

    } else {
      // Server return status tidak dikenal → fallback client
      status=clientStatus==='reachable'?'safe':clientStatus==='timeout'?'blocked':'down';
      ms=clientMs;
      detail='Status tidak dikenal, menggunakan hasil browser';
    }
  }

  checkState[idx]={status,ms,detail};
  updateCard(idx);
}

async function recheckAll(){
  DOMAINS.forEach((_,i)=>{checkState[i]={status:'checking'};});
  renderAll(false);
  const concurrency=3;let idx=0;
  async function worker(){while(idx<DOMAINS.length){const i=idx++;await checkOne(i);}}
  await Promise.all(Array.from({length:Math.min(concurrency,DOMAINS.length)},worker));
  updateLastChecked();showToast('Pengecekan selesai');
}

/* ── FAQ Accordion ── */
function toggleFaq(i){
  const item=document.getElementById('faq-'+i);
  const btn=item&&item.querySelector('.faq-q');
  if(!item)return;
  const isOpen=item.classList.contains('open');
  // Close all others
  document.querySelectorAll('.faq-item.open').forEach(el=>{
    if(el!==item){el.classList.remove('open');const b=el.querySelector('.faq-q');if(b)b.setAttribute('aria-expanded','false');}
  });
  item.classList.toggle('open',!isOpen);
  if(btn)btn.setAttribute('aria-expanded',String(!isOpen));
}

loadPrefs();renderAll(true);recheckAll();
</script>
</body>
</html>`;
}

// ████████████████████████████████████████████████████████████
//  BUILD HTML — KATEGORI PAGE
// ████████████████████████████████████████████████████████████

function buildKategoriHTML(tag, filteredDomains, clsMap, requestUrl, cfg, tags) {
  const { brand, tld, siteUrl } = cfg;
  const tagLabel   = escapeHtml(tag.toUpperCase());
  const tagDisplay = escapeHtml(tag);

  const listHtml = filteredDomains.length
    ? filteredDomains.map(d => `
    <li class="${clsMap.item}">
      <div class="${clsMap.itemTop}">
        <div class="${clsMap.iconWrap}" aria-hidden="true">${escapeHtml(d.name.replace(/[^a-zA-Z0-9 ]/g,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join('') || d.name[0].toUpperCase())}</div>
        <div class="${clsMap.nameWrap}">
          <span class="${clsMap.name}">${escapeHtml(d.name)}</span>
          <span class="${clsMap.url}">${escapeHtml(new URL(d.url).hostname)}</span>
        </div>
      </div>
      <p class="${clsMap.desc}">${escapeHtml(d.desc)}</p>
      <a href="${escapeHtml(siteUrl)}/go/${encodeURIComponent(slugify(d.name))}" class="${clsMap.btn}" rel="nofollow noopener" target="_blank" aria-label="Akses ${escapeHtml(d.name)}">Akses &rarr;</a>
    </li>
  `).join('')
    : `<li class="${clsMap.empty}" role="status"><p>Belum ada domain dalam kategori ini.</p></li>`;

  const siloLinks = tags.map(t =>
    `<a href="${escapeHtml(siteUrl)}/kategori/${encodeURIComponent(t)}" class="${clsMap.silo}${t === tag ? ' ' + clsMap.siloActive : ''}" ${t === tag ? 'aria-current="page"' : ''}>${escapeHtml(t)}</a>`
  ).join('');

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `Direktori ${tagLabel} - ${brand}${tld}`,
    "description": `Kumpulan domain terpercaya untuk kategori ${tag} di Indonesia.`,
    "url": requestUrl,
    "isPartOf": { "@type": "WebSite", "name": brand, "url": siteUrl },
    "about": {
      "@type": "Thing", "name": tag,
      "sameAs": [
        `https://en.wikipedia.org/wiki/${encodeURIComponent(tag)}`,
        `https://www.wikidata.org/wiki/Special:Search?search=${encodeURIComponent(tag)}`,
      ],
    },
  });

  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Kategori ${tagLabel} — ${escapeHtml(brand + tld)}</title>
<meta name="description" content="Temukan domain terbaik kategori ${tagDisplay} di ${escapeHtml(brand + tld)}. Direktori domain viral terpercaya Indonesia.">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${escapeHtml(siteUrl)}/kategori/${encodeURIComponent(tag)}">
<meta property="og:title" content="Kategori ${tagLabel} — ${escapeHtml(brand + tld)}">
<meta property="og:description" content="Temukan domain terbaik kategori ${tagDisplay} di ${escapeHtml(brand + tld)}.">
<meta property="og:url" content="${escapeHtml(siteUrl)}/kategori/${encodeURIComponent(tag)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script type="application/ld+json">${jsonLd}</script>
<style>
${SHARED_CSS}

/* ── Header ── */
header{padding:32px 0 24px;border-bottom:1px solid var(--border)}
.header-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;gap:12px}
.back-link{
  display:inline-flex;align-items:center;gap:7px;
  font-family:var(--mono);font-size:11px;color:var(--muted);text-decoration:none;
  border:1px solid var(--border);background:var(--surface2);
  padding:6px 13px;border-radius:var(--radius-sm);transition:all .15s;
}
.back-link:hover{border-color:var(--border2);color:var(--text2);background:var(--surface3)}
.category-badge{
  display:inline-flex;align-items:center;gap:6px;
  background:rgba(77,158,255,.09);border:1px solid rgba(77,158,255,.25);
  padding:4px 12px;border-radius:20px;
  font-family:var(--mono);font-size:10px;font-weight:600;color:var(--accent);letter-spacing:.06em;
}
.page-title{
  font-family:var(--sans);font-size:clamp(22px,4vw,32px);font-weight:600;
  color:var(--text);line-height:1.2;letter-spacing:-.02em;
}
.page-title .hl{
  background:linear-gradient(90deg,var(--accent),var(--accent2));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.page-sub{font-family:var(--mono);font-size:12px;color:var(--muted);margin-top:8px}
.silo-nav{
  display:flex;flex-wrap:wrap;gap:6px;
  padding:20px 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border);
  margin-top:24px;
}
.silo-nav-label{
  font-family:var(--mono);font-size:10px;color:var(--muted);
  align-self:center;margin-right:4px;letter-spacing:.06em;
}
.${clsMap.silo}{
  display:inline-flex;align-items:center;padding:6px 14px;
  border-radius:20px;font-family:var(--mono);font-size:11px;font-weight:500;
  text-decoration:none;background:var(--surface2);border:1px solid var(--border);
  color:var(--muted);transition:all .15s;
}
.${clsMap.silo}:hover{border-color:var(--border3);color:var(--text2);background:var(--surface3)}
.${clsMap.siloActive}{
  background:rgba(77,158,255,.09)!important;border-color:rgba(77,158,255,.3)!important;
  color:var(--accent)!important;font-weight:600;
}
.domain-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));
  gap:12px;list-style:none;margin:24px 0;
}
.${clsMap.item}{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:18px 20px;
  display:flex;flex-direction:column;gap:12px;transition:all .18s;
}
.${clsMap.item}:hover{border-color:var(--border2);transform:translateY(-2px);box-shadow:var(--shadow)}
.${clsMap.itemTop}{display:flex;align-items:center;gap:10px}
.${clsMap.iconWrap}{
  width:34px;height:34px;border-radius:8px;
  background:linear-gradient(135deg,var(--surface3),var(--surface4));
  border:1px solid var(--border2);
  display:flex;align-items:center;justify-content:center;
  font-family:var(--mono);font-size:12px;font-weight:700;color:var(--accent);flex-shrink:0;
}
.${clsMap.nameWrap}{min-width:0;flex:1;display:flex;flex-direction:column;gap:2px}
.${clsMap.name}{font-family:var(--mono);font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${clsMap.url}{font-family:var(--mono);font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${clsMap.desc}{font-size:13px;color:var(--text2);line-height:1.6;flex:1}
.${clsMap.btn}{
  display:inline-flex;align-items:center;gap:6px;
  background:linear-gradient(135deg,rgba(77,158,255,.08),rgba(123,110,246,.08));
  border:1px solid rgba(77,158,255,.22);
  color:var(--accent);padding:8px 16px;border-radius:var(--radius-sm);
  text-decoration:none;font-family:var(--mono);font-size:11px;font-weight:600;
  transition:all .15s;width:fit-content;
}
.${clsMap.btn}:hover{border-color:rgba(77,158,255,.4);background:rgba(77,158,255,.14);box-shadow:var(--glow-accent)}
.${clsMap.empty}{
  background:var(--surface);border:1px solid var(--border);
  border-radius:var(--radius);padding:48px;
  text-align:center;font-family:var(--mono);font-size:13px;color:var(--muted);
}
.authority-footer{
  margin-top:48px;padding-top:24px;border-top:1px solid var(--border);
  font-family:var(--mono);font-size:11px;color:var(--muted2);
  display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;
}
.authority-footer a{color:var(--muted);text-decoration:none;transition:color .15s}
.authority-footer a:hover{color:var(--text2)}
@media(max-width:640px){
  header{padding:24px 0 18px}
  .page-title{font-size:22px}
  .domain-grid{grid-template-columns:1fr}
}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="header-top">
      <a href="${escapeHtml(siteUrl)}/" class="back-link" aria-label="Kembali ke beranda">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 4L6 8l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        Beranda
      </a>
      <div class="category-badge" aria-label="Kategori aktif: ${tagDisplay}"># ${tagDisplay}</div>
    </div>
    <h1 class="page-title">Domain Kategori <span class="hl">${tagLabel}</span></h1>
    <p class="page-sub">${filteredDomains.length} domain ditemukan dalam kategori ini</p>
    <nav class="silo-nav" aria-label="Navigasi semua kategori">
      <span class="silo-nav-label" aria-hidden="true">Kategori:</span>
      ${siloLinks}
    </nav>
  </header>
  <main>
    <ul class="domain-grid" aria-label="Daftar domain kategori ${tagDisplay}">
      ${listHtml}
    </ul>
  </main>
  <footer class="authority-footer" aria-label="Footer halaman">
    <span>Referensi:
      <a href="https://id.wikipedia.org/wiki/${encodeURIComponent(tag)}" target="_blank" rel="nofollow noopener">Wikipedia</a> &middot;
      <a href="https://www.google.com/search?q=${encodeURIComponent(tag)}" target="_blank" rel="nofollow noopener">Google</a>
    </span>
    <span>&copy; ${new Date().getFullYear()} ${escapeHtml(brand + tld)}</span>
  </footer>
</div>
</body>
</html>`;
}

// ████████████████████████████████████████████████████████████
//  WORKER HANDLER — ROUTING
// ████████████████████████████████████████████████████████████

export default {
  async fetch(request, env) {
    const url    = new URL(request.url);
    const domain = url.hostname;
    const path   = url.pathname;

    const { cfg, domains, tags } = resolveConfig(env);
    const ifNoneMatch = request.headers.get('If-None-Match');

    // === ROUTE: Homepage ===
    if (path === '/') {
      const html = buildHomepageHTML(cfg, domains, tags);
      const etag = makeETag(html);
      if (ifNoneMatch && ifNoneMatch === etag) {
        const h = new Headers({ 'ETag': etag, 'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400' });
        applySecurityHeaders(h);
        return new Response(null, { status: 304, headers: h });
      }
      return htmlResponse(html);
    }

    // === ROUTE: Kategori ===
    if (path.startsWith('/kategori/')) {
      const tag = decodeURIComponent(path.replace('/kategori/', '').replace(/\/$/, '')).toLowerCase();
      if (!tags.includes(tag)) {
        const h = new Headers({ 'Content-Type': 'text/html;charset=UTF-8' });
        applySecurityHeaders(h);
        return new Response(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>404 — ${escapeHtml(cfg.brand + cfg.tld)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{background:#07090e;color:#e2e8f4;font-family:monospace;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center}h1{font-size:48px;color:#4d9eff;margin-bottom:12px}p{color:#4e607a}a{color:#4d9eff;text-decoration:none}</style></head><body><div><h1>404</h1><p>Kategori tidak ditemukan.</p><br><a href="${escapeHtml(cfg.siteUrl)}/">← Kembali ke beranda</a></div></body></html>`, { status: 404, headers: h });
      }
      const filteredDomains = domains.filter(d => d.tags && d.tags.includes(tag));
      const clsMap = {
        item:       getPersistentClass('item',     path, domain),
        itemTop:    getPersistentClass('itemtop',  path, domain),
        iconWrap:   getPersistentClass('iconwrap', path, domain),
        nameWrap:   getPersistentClass('namewrap', path, domain),
        name:       getPersistentClass('name',     path, domain),
        url:        getPersistentClass('url',      path, domain),
        desc:       getPersistentClass('desc',     path, domain),
        btn:        getPersistentClass('btn',      path, domain),
        empty:      getPersistentClass('empty',    path, domain),
        silo:       getPersistentClass('silo',     path, domain),
        siloActive: getPersistentClass('siloact',  path, domain),
      };
      const html = buildKategoriHTML(tag, filteredDomains, clsMap, url.href, cfg, tags);
      return htmlResponse(html);
    }

    // === ROUTE: /go/:token-or-slug ===
    // Supports two formats:
    //   1. HMAC-signed token: "<b64u>.<b64u>"  (from client-side openDomain / copyLink)
    //   2. Plain slug:        "sangelink"       (from server-rendered kategori page & /api/domains)
    if (path.startsWith('/go/')) {
      const token = decodeURIComponent(path.replace('/go/', '').replace(/\/$/, ''));

      let idx = -1;

      // Detect format: tokens always contain a '.' separator
      if (token.includes('.')) {
        // ── HMAC token path ──
        const verified = await verifyToken(token, cfg.linkSecret);
        if (!verified) {
          const h = new Headers({
            'Location': cfg.siteUrl + '/?err=link_expired',
            'Cache-Control': 'no-store',
          });
          applySecurityHeaders(h);
          return new Response(null, { status: 302, headers: h });
        }
        idx = verified.idx;
      } else {
        // ── Slug path (from kategori page / API) ──
        idx = domains.findIndex(d => slugify(d.name) === token);
        if (idx === -1) {
          const h = new Headers({
            'Location': cfg.siteUrl + '/?err=not_found',
            'Cache-Control': 'no-store',
          });
          applySecurityHeaders(h);
          return new Response(null, { status: 302, headers: h });
        }
      }

      if (idx < 0 || idx >= domains.length) {
        const h = new Headers({ 'Location': cfg.siteUrl + '/', 'Cache-Control': 'no-store' });
        applySecurityHeaders(h); // Bug 4 fix: tambah security headers
        return new Response(null, { status: 302, headers: h });
      }

      const dest = domains[idx].url;
      const h = new Headers({
        'Location': dest,
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex',
        // Do not send Referer to destination — hides origin
        'Referrer-Policy': 'no-referrer',
      });
      applySecurityHeaders(h);
      return new Response(null, { status: 302, headers: h });
    }

    // === ROUTE: /robots.txt ===
    if (path === '/robots.txt') {
      const robots = `User-agent: *\nAllow: /\nDisallow: /go/\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`;
      const h = new Headers({ 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=86400' });
      applySecurityHeaders(h);
      return new Response(robots, { headers: h });
    }

    // === ROUTE: /sitemap.xml ===
    if (path === '/sitemap.xml') {
      const today = new Date().toISOString().split('T')[0];
      const categoryUrls = tags.map(tag =>
        `<url><loc>${cfg.siteUrl}/kategori/${encodeURIComponent(tag)}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>0.8</priority></url>`
      ).join('');
      const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${cfg.siteUrl}/</loc><lastmod>${today}</lastmod><changefreq>hourly</changefreq><priority>1.0</priority></url>${categoryUrls}</urlset>`;
      const h = new Headers({ 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600', 'Vary': 'Accept-Encoding' });
      applySecurityHeaders(h);
      return new Response(xml, { headers: h });
    }

    // === ROUTE: /health ===
    if (path === '/health') {
      const body = JSON.stringify({ ok: true, version: 'v10.0', domains: domains.length, tags });
      const h = new Headers({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      applySecurityHeaders(h);
      return new Response(body, { headers: h });
    }

    // === ROUTE: /api/domains ===
    if (path === '/api/domains') {
      const tagFilter = url.searchParams.get('tag');
      let list = domains;
      if (tagFilter) {
        const t = tagFilter.toLowerCase();
        list = tags.includes(t) ? domains.filter(d => d.tags && d.tags.includes(t)) : [];
      }
      const domainIndexMap = new Map(domains.map((d, i) => [d, i]));
      const data = list.map((d) => ({
        id: domainIndexMap.get(d) ?? -1, name: d.name,
        host: (() => { try { return new URL(d.url).hostname; } catch { return ''; } })(),
        desc: d.desc, tags: d.tags,
        slug: slugify(d.name),
        shortlink: cfg.siteUrl + '/go/' + slugify(d.name),
      }));
      const body = JSON.stringify({ ok: true, count: data.length, tag: tagFilter || null, domains: data });
      const h = new Headers({
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=60',
      });
      applySecurityHeaders(h);
      return new Response(body, { headers: h });
    }

    // === ROUTE: /api/token ===
    // Issue a short-lived HMAC-signed token for a domain index.
    // Client never sees the real URL — only the token.
    if (path === '/api/token' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { body = {}; }
      const idx = parseInt(body.idx, 10);
      if (isNaN(idx) || idx < 0 || idx >= domains.length) {
        const eh = new Headers({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
        return new Response(JSON.stringify({ ok: false, error: 'invalid_idx' }), { status: 400, headers: eh });
      }
      const token = await makeToken(idx, cfg.linkSecret, cfg.tokenTtlMs);
      const rh = new Headers({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
      applySecurityHeaders(rh);
      return new Response(JSON.stringify({ ok: true, token }), { headers: rh });
    }

    if (path === '/api/token' && request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      }});
    }

    // === ROUTE: /api/check ===
    // Server-side domain probe — runs on Cloudflare edge OUTSIDE Indonesian ISP network.
    // Accepts {idx} — resolves URL server-side, never exposes it to client.
    if (path === '/api/check' && request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { body = {}; }

      // Accept either idx (preferred, URL stays server-side) or url (legacy fallback)
      let targetUrl = '';
      if (typeof body.idx === 'number' || typeof body.idx === 'string') {
        const idx = parseInt(body.idx, 10);
        if (!isNaN(idx) && idx >= 0 && idx < domains.length) {
          targetUrl = domains[idx].url;
        }
      } else if (typeof body.url === 'string') {
        targetUrl = body.url.trim(); // legacy fallback
      }

      if (!targetUrl) {
        const eh = new Headers({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
        return new Response(JSON.stringify({ ok: false, error: 'invalid_idx' }), { status: 400, headers: eh });
      }

      // Validate URL
      let parsed;
      try { parsed = new URL(targetUrl); } catch {
        const eh = new Headers({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
        return new Response(JSON.stringify({ ok: false, error: 'invalid_url' }), { status: 400, headers: eh });
      }
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        const eh = new Headers({ 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
        return new Response(JSON.stringify({ ok: false, error: 'invalid_protocol' }), { status: 400, headers: eh });
      }

      const hostname = parsed.hostname;
      const baseUrl  = `${parsed.protocol}//${hostname}`;

      // ── 1. DNS-over-HTTPS probe (detects DNS poisoning by Indonesian ISPs)
      //    Compare resolution from Cloudflare (1.1.1.1) vs Google (8.8.8.8)
      //    If IPs differ significantly → DNS poisoning suspected
      async function dnsProbe(dohUrl) {
        try {
          const r = await fetch(`${dohUrl}?name=${encodeURIComponent(hostname)}&type=A`, {
            headers: { 'Accept': 'application/dns-json' },
            signal: AbortSignal.timeout(4000),
          });
          if (!r.ok) return null;
          const j = await r.json();
          // RCODE 3 = NXDOMAIN (domain doesn't exist)
          // Some ISPs return RCODE 0 but with forged IP (redirect to block page)
          return {
            rcode:   j.Status,
            answers: (j.Answer || []).filter(a => a.type === 1).map(a => a.data),
          };
        } catch { return null; }
      }

      // ── 2. HTTP reachability probe (server-side fetch, bypasses ISP entirely)
      //    Try multiple paths in parallel, take best result
      async function httpProbe() {
        const paths   = ['/', '/favicon.ico', '/robots.txt'];
        const timeout = 8000;
        const results = await Promise.allSettled(
          paths.map(async p => {
            const start = Date.now();
            const r = await fetch(baseUrl + p, {
              method:  'HEAD',
              redirect: 'follow',
              signal:  AbortSignal.timeout(timeout),
              headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ViralinBot/1.0)' },
            });
            return { ok: r.ok || r.status < 500, status: r.status, ms: Date.now() - start, path: p };
          })
        );
        const fulfilled = results
          .filter(r => r.status === 'fulfilled')
          .map(r => r.value);
        const best = fulfilled.find(r => r.ok) || fulfilled[0] || null;
        const allFailed = fulfilled.length === 0 || fulfilled.every(r => !r.ok);
        return { best, allFailed, responses: fulfilled };
      }

      // Run DNS probes in parallel with HTTP probe
      const [cfDns, gDns, http] = await Promise.all([
        dnsProbe('https://cloudflare-dns.com/dns-query'),
        dnsProbe('https://dns.google/resolve'),
        httpProbe(),
      ]);

      // ── Classify DNS result
      let dnsStatus = 'ok';
      let dnsDetail = '';
      if (!cfDns && !gDns) {
        dnsStatus = 'unknown';
        dnsDetail = 'DNS tidak dapat dicek';
      } else if (cfDns && cfDns.rcode === 3) {
        dnsStatus = 'nxdomain';
        dnsDetail = 'Domain tidak ada (NXDOMAIN)';
      } else if (cfDns && gDns && cfDns.answers.length && gDns.answers.length) {
        // Check if IPs are completely disjoint — strong signal of DNS poisoning
        const cfSet = new Set(cfDns.answers);
        const gSet  = new Set(gDns.answers);
        const overlap = [...cfSet].filter(ip => gSet.has(ip));
        if (overlap.length === 0) {
          dnsStatus = 'poisoned';
          dnsDetail = `DNS poisoning terdeteksi — CF: ${cfDns.answers[0]}, Google: ${gDns.answers[0]}`;
        }
      } else if (cfDns && cfDns.rcode !== 0) {
        dnsStatus = 'error';
        dnsDetail = `DNS error rcode=${cfDns.rcode}`;
      }

      // ── Classify HTTP result + combine with DNS
      let status, detail, statusCode = null, latencyMs = null;

      if (dnsStatus === 'nxdomain') {
        status = 'down';
        detail = 'Domain tidak terdaftar atau sudah expired';
      } else if (dnsStatus === 'poisoned') {
        // DNS poisoning = ISP block via DNS manipulation
        status = 'blocked';
        detail = dnsDetail;
      } else if (http.allFailed || !http.best) {
        // DNS ok but HTTP unreachable from Cloudflare edge → server genuinely down
        status = 'down';
        detail = 'Server tidak dapat dijangkau dari luar Indonesia';
      } else {
        statusCode = http.best.status;
        latencyMs  = http.best.ms;

        if (http.best.ok) {
          status = latencyMs > 4000 ? 'slow' : 'safe';
          detail = status === 'slow'
            ? `Lambat dari edge (${latencyMs}ms) — server overload atau throttled`
            : `Dapat diakses (HTTP ${statusCode}, ${latencyMs}ms)`;
        } else if (statusCode >= 500) {
          status = 'down';
          detail = `Server error HTTP ${statusCode} — server bermasalah`;
        } else if (statusCode === 403 || statusCode === 401) {
          // 403/401 from server = server is up, just restricts access
          status = 'safe';
          detail = `HTTP ${statusCode} — server aktif, akses dibatasi`;
        } else {
          status = 'down';
          detail = `HTTP ${statusCode} — tidak dapat diakses`;
        }
      }

      const result = {
        ok:         true,
        status,
        detail,
        statusCode,
        latencyMs,
        dns: { status: dnsStatus, detail: dnsDetail, cfAnswers: cfDns?.answers || [], gAnswers: gDns?.answers || [] },
        checkedFrom: 'cloudflare-edge',
      };
      const rh = new Headers({
        'Content-Type':                'application/json',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control':               'no-store',
      });
      applySecurityHeaders(rh);
      return new Response(JSON.stringify(result), { headers: rh });
    }

    // === ROUTE: /api/check OPTIONS preflight ===
    if (path === '/api/check' && request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin':  '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    // === 404 ===
    const h = new Headers({ 'Content-Type': 'text/html;charset=UTF-8' });
    applySecurityHeaders(h);
    return new Response(`<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>404 — ${escapeHtml(cfg.brand + cfg.tld)}</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{background:#07090e;color:#e2e8f4;font-family:monospace;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center}h1{font-size:48px;color:#4d9eff;margin-bottom:12px}p{color:#4e607a}a{color:#4d9eff;text-decoration:none}</style></head><body><div><h1>404</h1><p>Halaman tidak ditemukan.</p><br><a href="${escapeHtml(cfg.siteUrl)}/">← Kembali ke beranda</a></div></body></html>`, { status: 404, headers: h });
  },
};
