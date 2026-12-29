// Writes every page as plain HTML, plus sitemap.xml, 404.html and llms.txt.
// Usage: node build.js            -> the website, in the folder above
//        node build.js --single F -> one self-contained page F (for the Claude artifact copy)
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const React = require("react"), { renderToStaticMarkup } = require("react-dom/server");
const ROOT = path.join(__dirname, ".."), SITE = "https://jagannathfabrics.com";
const rd = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const src = { css: rd("site.css"), data: rd("data.js"), pages: rd("pages.js"), app: rd("app.js"), fab: rd("fabrics.js") };
const v = crypto.createHash("sha1").update(Object.values(src).join("")).digest("hex").slice(0, 8);
const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const CDN = "https://cdnjs.cloudflare.com/ajax/libs/";

function load(route) {
  const w = { React, console, JFSSR: route, JFpick: { has: () => false, text: () => "" } };
  w.window = w; vm.createContext(w);
  for (const k of ["data", "pages", "app"]) vm.runInContext(src[k], w);
  return w;
}
const W = load("home"), R = W.JFROUTES, by = Object.fromEntries(W.JFDATA.map(d => [d.r, d]));
const ORG = { "@type": "Organization", "@id": SITE + "/#org", name: "Jagannath Fabrics", url: SITE + "/", logo: SITE + "/img/logo.png", image: SITE + "/img/share.jpg",
  description: "Jacquard, brocade and damask fabric manufacturer and exporter in Sachin, Surat, India since 1998.", foundingDate: "1998", email: "jagannathfabrics@gmail.com", telephone: "+919978633155",
  address: { "@type": "PostalAddress", streetAddress: "D2/15, Road No. 4, Hojiwala Industrial Estate, Sachin", addressLocality: "Surat", addressRegion: "Gujarat", postalCode: "394230", addressCountry: "IN" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+919978633155", email: "jagannathfabrics@gmail.com", availableLanguage: ["en", "hi", "gu"] },
  knowsAbout: ["Jacquard fabric", "Brocade fabric", "Damask fabric", "Satin jacquard fabric", "Upholstery fabric"] };
function ld(r) {
  const u = SITE + R[r][0], g = [ORG];
  if (r === "home") g.push({ "@type": "WebSite", "@id": SITE + "/#site", url: SITE + "/", name: "Jagannath Fabrics", publisher: { "@id": SITE + "/#org" } });
  else g.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: W.JFLABEL[r], item: u }] });
  g.push({ "@type": { about: "AboutPage", contact: "ContactPage", collection: "CollectionPage" }[r] || "WebPage", "@id": u + "#page", url: u, name: R[r][1], description: R[r][2], inLanguage: "en", about: { "@id": SITE + "/#org" } });
  if (W.JFPAGES[r]) g.push({ "@type": "FAQPage", mainEntity: W.JFPAGES[r].faq.map(q => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c");
}
const ICON = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%231a1a1a'/%3E%3Ctext x='32' y='42' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='30' fill='%23f7f3ea'%3EJF%3C/text%3E%3C/svg%3E`;
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,300;1,9..144,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">`;
function head(r) {
  const [p, t, d] = R[r], pic = W.JFPAGES[r] ? `${SITE}/img/${W.JFPAGES[r].img.toLowerCase()}.webp` : SITE + "/img/share.jpg";
  return `<!doctype html>
<html lang="en" class="jf-first"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(d)}">
<link rel="canonical" href="${SITE}${p}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="icon" type="image/svg+xml" href="${ICON}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Jagannath Fabrics">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(d)}">
<meta property="og:url" content="${SITE}${p}">
<meta property="og:image" content="${pic}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${ld(r)}</script>
${FONTS}`;
}
function body(r) {
  const w = load(r);
  let h = renderToStaticMarkup(React.createElement(w.JFApp));
  if (r === "home") h = h.replace("<header ", '<header class="jx-top" ').replace(/(<div class="page-enter">)<section /, '$1<section class="jx-hero" ').replace('class="jx-hero" style="', 'class="jx-hero" style="--accent:#9be6d8;');
  return h;
}
if (process.argv[2] === "--single") {
  const js = s => s.replace(/<\/script/gi, "<\\/script");
  const out = head("home").replace(' class="jf-first"', "") + `
<style>
${src.css}</style>
</head><body><div id="root"><h1>${esc(R.home[1])}</h1><p>${esc(R.home[2])}</p></div>
<script>window.JFBASE="";window.JFURLS=false;</script>
<script>${js(src.data)}</script>
<script src="fabrics.js"></script>
<script src="${CDN}react/18.3.1/umd/react.production.min.js"></script>
<script src="${CDN}react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script>${js(src.pages)}</script>
<script>${js(src.app)}</script>
</body></html>
`;
  fs.writeFileSync(process.argv[3], out); process.exit();
}
const day = new Date().toISOString().slice(0, 10), urls = [];
for (const r of Object.keys(R)) {
  const html = `${head(r)}
<link rel="stylesheet" href="/site.css?v=${v}">
</head><body><div id="root">${body(r)}</div>
<script defer src="/data.js?v=${v}"></script>
<script defer src="/fabrics.js?v=${v}"></script>
<script defer src="${CDN}react/18.3.1/umd/react.production.min.js"></script>
<script defer src="${CDN}react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script defer src="/pages.js?v=${v}"></script>
<script defer src="/app.js?v=${v}"></script>
</body></html>
`;
  const f = path.join(ROOT, R[r][0], "index.html");
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html);
  const pics = r === "collection" ? W.JFDATA.map(d => d.r) : W.JFPAGES[r] ? [...new Set([W.JFPAGES[r].img, ...W.JFPAGES[r].designs])] : [];
  urls.push(`<url><loc>${SITE}${R[r][0]}</loc><lastmod>${day}</lastmod>${pics.map(i => `<image:image><image:loc>${SITE}/img/${i.toLowerCase()}${r === "collection" || i !== W.JFPAGES[r].img ? "-s" : ""}.webp</image:loc></image:image>`).join("")}</url>`);
}
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "404.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Jagannath Fabrics</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="/site.css?v=${v}"></head><body><main class="container lp" style="padding-top:96px;padding-bottom:96px"><h1>This page is not here.</h1><p class="lp-lead">The address may have changed. These pages are:</p>
<div class="lp-more"><ul>${Object.keys(R).map(r => `<li><a href="${R[r][0]}">${W.JFLABEL[r]}</a></li>`).join("")}</ul></div></main></body></html>
`);
fs.writeFileSync(path.join(ROOT, "llms.txt"), `# Jagannath Fabrics

> ${ORG.description} In-house rapier looms and partner mills. Sells wholesale by the metre to buyers in India and importers abroad.

- Address: D2/15, Road No. 4, Hojiwala Industrial Estate, Sachin, Surat 394230, Gujarat, India
- WhatsApp and phone: +91 99786 33155
- Email: jagannathfabrics@gmail.com
- Hours: Monday to Saturday, 10:00 to 19:00 IST
- Minimum order: around 50 metres
- Bulk time: usually 14 to 21 days
- Export: FOB, CFR, CIF or EXW; USD, EUR, GBP, AED or INR; TT or LC; from Nhava Sheva or Mundra

## Pages

${Object.keys(R).map(r => `- [${W.JFLABEL[r]}](${SITE}${R[r][0]}): ${R[r][2]}`).join("\n")}
`);
for (const r in R) console.log(R[r][1].length, R[r][2].length, R[r][0]);
