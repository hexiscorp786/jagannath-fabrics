/* Addresses, titles and search pages of jagannathfabrics.com.
   After any change here or in app.js, data.js, site.css or fabrics.js, run: cd tools && npm i && node build.js */
window.JFROUTES = {
  home: ["/", "Jacquard Fabric Manufacturer in Surat, India | Jagannath Fabrics", "Jacquard, brocade and damask fabric manufacturer and exporter in Surat, India since 1998. Custom designs, minimum order around 50 metres, shipped worldwide."],
  collection: ["/collection/", "Jacquard Fabric Designs: Damask, Floral, Paisley | Jagannath Fabrics", "See 32 jacquard fabric designs from our Surat unit: damask, floral, geometric and paisley, in 8 colour families. Pick the ones you like and ask for swatches."],
  jacquard: ["/jacquard-fabric/", "Jacquard Fabric Manufacturer & Wholesale Supplier, Surat | Jagannath", "Wholesale jacquard fabric woven in Surat on rapier looms with electronic jacquard heads. For dress, saree, bridal and furnishing. Minimum order around 50 metres."],
  brocade: ["/brocade-fabric/", "Brocade Fabric Manufacturer in Surat, India | Jagannath Fabrics", "Brocade fabric for bridal wear, lehengas, sarees and occasion clothing, woven in Surat since 1998. Zari-style patterns, custom designs, swatches by courier."],
  damask: ["/damask-fabric/", "Damask Fabric Manufacturer & Exporter, India | Jagannath Fabrics", "Damask fabric for upholstery, curtains and cushions, woven in Surat, India. Ogee, palmette and classic damask designs, custom colours, export worldwide."],
  satin: ["/satin-jacquard-fabric/", "Satin Jacquard Fabric Manufacturer, Surat | Jagannath Fabrics", "Satin jacquard fabric with a smooth, lustrous face for gowns, dresses and drape. Woven in Surat, India, with custom designs from around 50 metres."],
  dress: ["/dress-bridal-fabric/", "Jacquard Dress & Bridal Fabric Wholesale, Surat | Jagannath Fabrics", "Jacquard dress material and bridal fabric for lehengas, gowns, sarees and occasion wear. Wholesale from a Surat weaver, minimum order around 50 metres."],
  upholstery: ["/upholstery-curtain-fabric/", "Jacquard Upholstery & Curtain Fabric Manufacturer | Jagannath Fabrics", "Jacquard upholstery and curtain fabric, 54 to 58 inch wide, woven in Surat, India for furniture makers, curtain makers and importers. Custom colours and designs."],
  custom: ["/custom-jacquard-weaving/", "Custom Jacquard Fabric Weaving from 50 Metres | Jagannath Fabrics", "Send a sketch, tech pack or fabric reference and we weave it as jacquard in Surat, India. Custom motifs and shades from around 50 metres, swatch first."],
  export: ["/jacquard-fabric-exporter/", "Jacquard Fabric Exporter from India: Terms & Shipping | Jagannath", "Import jacquard fabric from Surat, India. FOB, CFR or CIF quotes in USD, EUR, GBP, AED or INR, TT or LC payment, full export papers and sea freight."],
  process: ["/process/", "How Jacquard Fabric Is Made: Our 6 Steps in Surat | Jagannath Fabrics", "How we make jacquard fabric in Surat: design, yarn, warping, rapier weaving, finishing and packing. See each step, from your artwork to a packed roll."],
  about: ["/about/", "About Jagannath Fabrics | Jacquard Weavers in Surat Since 1998", "Jagannath Fabrics weaves jacquard and designer fabric in Sachin, Surat, Gujarat. In-house rapier looms and partner mills, supplying India and importers abroad."],
  contact: ["/contact/", "Contact Jagannath Fabrics: Quotes, Swatches and Orders", "Ask for a jacquard fabric quote or swatches. WhatsApp +91 99786 33155 or email jagannathfabrics@gmail.com. We reply within one working day."]
};
window.JFLABEL = { home: "Home", collection: "All designs", jacquard: "Jacquard fabric", brocade: "Brocade fabric", damask: "Damask fabric", satin: "Satin jacquard fabric", dress: "Dress and bridal fabric", upholstery: "Upholstery and curtain fabric", custom: "Custom jacquard weaving", export: "Export and shipping", process: "How we weave", about: "About us", contact: "Contact" };
(() => {
  const MOQ = ["What is the minimum order?", "Around 50 metres. Tell us the design, colour and quantity you need and we will confirm it for your order."];
  const TIME = ["How long does an order take?", "Bulk orders usually take 14 to 21 days once the swatch and the order are confirmed. Shipping time to your country is extra."];
  const SWATCH = ["Can I see a swatch before I order?", "Yes. Pick designs from the collection or send your own reference, and we courier swatches in India and abroad. They usually arrive within a week."];
  const SPEC = ["What are the composition, width and weight?", "They depend on the design and the yarn you choose. Ask us about the design you like and we will give you the details for that cloth with the quote."];
  window.JFPAGES = {
    jacquard: {
      h: ["Jacquard fabric,", "woven in Surat."], img: "JF-13",
      lead: "We are a jacquard fabric manufacturer in Sachin, Surat. We have woven patterned cloth since 1998 for wholesalers, fabric shops, garment makers and importers.",
      facts: [["Minimum order", "Around 50 m"], ["Bulk time", "14 to 21 days"], ["Looms", "Rapier, electronic jacquard"], ["Sold", "Wholesale, by the metre"]],
      body: [
        ["What makes a fabric jacquard", ["In a jacquard, the pattern is woven into the cloth. It is not printed on top. The jacquard head lifts the warp threads one group at a time, so flowers, paisleys, damasks and fine geometry can all be built from the yarn itself.", "Because the design is part of the weave, it has texture you can feel and it cannot peel away like a surface print."]],
        ["What buyers use it for", ["- Dress material, sarees and occasion wear", "- Lehengas, gowns and other bridal clothing", "- Upholstery, cushions and curtains", "- Private-label ranges woven to the buyer's own motif"]],
        ["Yarns and colours", ["We work with viscose, polyester, silk and metallic zari, chosen to suit the design, the end use and your budget. One of our designs runs in 23 shades, and you can send a shade for us to match."]],
        ["Buying wholesale", ["We sell lot by lot, straight from the maker. You choose from running designs or bring your own, approve a swatch, then confirm the metres. Repeat orders are matched against our shade cards."]]
      ],
      designs: ["JF-01", "JF-09", "JF-13", "JF-14", "JF-15", "JF-19", "JF-26", "JF-29"],
      faq: [MOQ, SWATCH, SPEC, TIME], more: ["brocade", "damask", "satin", "custom"]
    },
    brocade: {
      h: ["Brocade fabric", "for bridal and occasion wear."], img: "JF-12",
      lead: "Rich, zari-style weaves for lehengas, sarees, blouses and festive clothing, made in Surat for wholesalers, boutiques and garment makers.",
      facts: [["Best for", "Bridal, lehenga, saree"], ["Minimum order", "Around 50 m"], ["Yarns", "Viscose, polyester, silk, zari"], ["Swatches", "By courier"]],
      body: [
        ["What brocade is", ["Brocade is a decorative jacquard in which extra coloured or metallic threads raise the pattern above the ground of the cloth. The figure stands out, catches the light and gives the fabric its festive look."]],
        ["Where it works best", ["- Lehengas and bridal skirts", "- Saree blouses, borders and yokes", "- Sherwanis, jackets and waistcoats", "- Costumes, vestments and traditional dress"]],
        ["Zari and yarn choice", ["Metallic zari can be used with viscose, polyester or silk. Tell us how the garment will be worn and what price you need to reach, and we suggest a yarn that fits both."]],
        ["Matching a wedding palette", ["Send a shade card, a photo or a cutting. We can weave a running design in your colour, or develop a new motif from your own reference."]]
      ],
      designs: ["JF-12", "JF-06", "JF-10", "JF-20"],
      faq: [["Is brocade the same as jacquard?", "Brocade is one kind of jacquard. All brocade with a complex figure is woven with a jacquard head, but a jacquard can also be flat and smooth, like damask."], MOQ, SPEC], more: ["dress", "satin", "jacquard", "custom"]
    },
    damask: {
      h: ["Damask fabric,", "classic to the thread."], img: "JF-04",
      lead: "Ogees, palmettes and garden damasks for upholstery, curtains and cushions, woven in Surat and exported to furnishing buyers worldwide.",
      facts: [["Best for", "Upholstery and drapes"], ["Furnishing width", "54 to 58 inch"], ["Minimum order", "Around 50 m"], ["Quotes", "FOB, CFR or CIF"]],
      body: [
        ["What damask is", ["Damask makes its pattern by changing the weave between the figure and the ground. The two areas reflect light differently, so the design shows clearly even when both are close in colour."]],
        ["Patterns we weave", ["- Ogee and trellis repeats, such as River ogee and Ink ogee", "- Traditional floral damask, such as Garden damask and Saffron damask", "- Palmette, quatrefoil and Mughal arch designs"]],
        ["Damask for interiors", ["Furniture makers use it on chairs, sofas and headboards. Curtain makers use it for full drapes and pelmets. Tell us which one it is for, because the right yarn and weight for a sofa are not the same as for a curtain."]],
        ["Tone on tone, or strong contrast", ["The same damask can look quiet in one colour family or bold in two. Ask for a swatch in both before you decide."]]
      ],
      designs: ["JF-02", "JF-04", "JF-08", "JF-21", "JF-23", "JF-24", "JF-28", "JF-32"],
      faq: [["Can you weave a damask from an old sample?", "Yes. Send us the piece or clear photos with a ruler beside the pattern. We chart the design, weave a swatch and send it for your approval."], MOQ, SPEC, TIME], more: ["upholstery", "jacquard", "export", "custom"]
    },
    satin: {
      h: ["Satin jacquard", "with a soft shine."], img: "JF-07",
      lead: "A smooth, lustrous cloth with the pattern woven in. Made for gowns, dresses and anything that needs to drape.",
      facts: [["Best for", "Gowns and drape"], ["Face", "Smooth and lustrous"], ["Minimum order", "Around 50 m"], ["Designs", "Running or your own"]],
      body: [
        ["What satin jacquard is", ["A satin weave lets the yarn float over several threads at a time, which gives the cloth its shine and soft hand. The jacquard head adds the motif to that surface, so you get shine and pattern in one fabric."]],
        ["Good uses", ["- Evening gowns and bridal gowns", "- Party dresses, skirts and blouses", "- Robes, linings and scarves", "- Light decorative drapes"]],
        ["Choosing a motif", ["Larger florals show off the shine on a full skirt. Small geometric repeats are easier to cut and match, and waste less cloth on fitted pieces."]],
        ["Care with cutting", ["Satin reflects light by direction. Cut all the pieces of a garment the same way up so that the colour looks even."]]
      ],
      designs: ["JF-07", "JF-16", "JF-18", "JF-22"],
      faq: [["Does satin mean silk?", "No. Satin is a weave, not a fibre. It can be woven in polyester, viscose or silk. Ask us which one a design is quoted in."], MOQ, SWATCH], more: ["dress", "brocade", "jacquard", "collection"]
    },
    dress: {
      h: ["Dress and bridal", "jacquard fabric."], img: "JF-19",
      lead: "Woven designs for lehengas, gowns, sarees and occasion wear, supplied by the metre to garment makers, boutiques and wholesalers.",
      facts: [["Best for", "Lehenga, gown, saree"], ["Minimum order", "Around 50 m"], ["Bulk time", "14 to 21 days"], ["Your motif", "From around 50 m"]],
      body: [
        ["Which cloth for which garment", ["- Lehenga or structured skirt: brocade with a raised figure", "- Gown or flowing dress: satin jacquard", "- Suit, kurta or jacket: a small geometric or floral jacquard", "- Saree and blouse: paisley and floral repeats"]],
        ["For labels and boutiques", ["With a minimum of around 50 metres, a small label can carry a woven design without buying a full season of stock. Start with one running design, see how it sells, then repeat it."]],
        ["For traditional and festive dress", ["Paisley, floral and folk block patterns also suit traditional costumes, church and festival clothing. If a dress code fixes the colour or motif, send us a reference and we will work from it."]],
        ["Plan your metres", ["Large motifs need extra cloth for matching at the seams. Tell us the garment and size range with your inquiry and ask for the pattern repeat before you fix the quantity."]]
      ],
      designs: ["JF-19", "JF-05", "JF-09", "JF-25", "JF-10", "JF-13", "JF-11", "JF-30"],
      faq: [MOQ, ["Can I order several designs together?", "Yes, tell us the designs and the metres of each. We will confirm the minimum for the mix in the quote."], SWATCH, TIME], more: ["brocade", "satin", "custom", "collection"]
    },
    upholstery: {
      h: ["Upholstery and curtain", "jacquard fabric."], img: "JF-29",
      lead: "Furnishing jacquards for sofas, chairs, cushions and curtains, woven in Surat for furniture makers, curtain makers, wholesalers and importers.",
      facts: [["Width", "54 to 58 inch"], ["Minimum order", "Around 50 m"], ["Bulk time", "14 to 21 days"], ["Colours", "Running or matched"]],
      body: [
        ["For upholstery", ["Trellis, tile and damask repeats sit well on chairs, sofas and headboards. Tell us how heavily the piece will be used. If you need a rub test or a fire-safety standard for your market, say so in the inquiry, before we quote."]],
        ["For curtains", ["Ogees, stripes of leaf and large florals look best in full drapes. Give us the finished drop and the number of windows, and check the pattern repeat before you fix the metres."]],
        ["For cushions and trims", ["A cushion shows one motif at a time, so a strong single figure works better than a very wide repeat. The same design can be ordered for the curtain and the cushion."]],
        ["See it in a room first", ["Our home page has a room where you can put each design on a curtain, an armchair, a cushion or a dress. It shows colour and scale. The swatch is the real test."]]
      ],
      designs: ["JF-02", "JF-11", "JF-14", "JF-16", "JF-21", "JF-24", "JF-29", "JF-31"],
      faq: [["Do you supply furniture makers and importers?", "Yes, we weave for the furnishing trade in India and abroad. Send the quantity, the use and any test your project needs."], MOQ, SPEC, TIME], more: ["damask", "jacquard", "export", "custom"]
    },
    custom: {
      h: ["Custom jacquard,", "from your drawing."], img: "JF-10",
      lead: "Bring a sketch, a tech pack or an old piece of cloth. We chart it, weave a swatch and then run your metres.",
      facts: [["Minimum", "Around 50 m"], ["We work from", "Sketch, file or cloth"], ["First step", "Swatch for approval"], ["Bulk time", "14 to 21 days"]],
      body: [
        ["What to send us", ["- The artwork, a photo or a sample of cloth", "- The size of one full repeat, if you know it", "- The colours, as a shade card number or a cutting", "- What the fabric is for, and how many metres you need"]],
        ["What happens next", ["Our design team turns the artwork into a chart for the jacquard head and shows you how it will weave. You approve a swatch, we agree the price and date in writing, and then we weave the bulk."]],
        ["What weaves well", ["Clear shapes, solid areas and a limited number of colours give the sharpest result. Very fine lines and photo-like shading can be simplified for the loom, and we will tell you where."]],
        ["Private label", ["Brands and wholesalers can order their own motif. If you want a design kept for you alone, say so in the inquiry so that it can be agreed in writing with the order."]]
      ],
      designs: ["JF-25", "JF-27", "JF-31", "JF-03"],
      faq: [["Can I order custom fabric in a small quantity?", "Yes. Custom motifs start from around 50 metres."], ["What file should I send?", "A clear picture is enough to begin. If you have the artwork in a design file, send that as well."], TIME], more: ["process", "jacquard", "brocade", "export"]
    },
    export: {
      h: ["Jacquard fabric exporter,", "Surat to your port."], img: "JF-08",
      lead: "We supply importers, wholesalers and brands outside India with jacquard, brocade and damask fabric. Tell us your port and we quote to it.",
      facts: [["Terms", "FOB, CFR, CIF, EXW"], ["Currency", "USD, EUR, GBP, AED, INR"], ["Payment", "TT or LC"], ["Ports", "Nhava Sheva, Mundra"]],
      body: [
        ["How an export order works", ["- Send the fabric, quantity, country and port", "- Approve the swatches we courier to you", "- Confirm the proforma invoice, with price, terms and ship date", "- We weave, pack and ship, usually 14 to 21 days for bulk"]],
        ["Papers with every shipment", ["- Commercial invoice", "- Packing list", "- Certificate of origin", "- Bill of lading"]],
        ["Choosing your terms", ["On FOB you book the freight from the Indian port. On CFR we pay the freight to your port, and on CIF we also insure the goods. If this is your first import, ask for a CIF price so that you can compare the full cost. Import duty and local tax in your country are paid by you."]],
        ["Inspection and EU buyers", ["You can visit us or send your own inspection agency before the goods leave. For buyers selling in the EU, we can prepare a digital product passport with fibre composition, origin and supply-chain details linked to a QR code."]]
      ],
      designs: ["JF-08", "JF-02", "JF-15", "JF-28"],
      faq: [["Do you ship small export orders?", "Yes. The minimum is around 50 metres, and sea freight can go as a shared container (LCL) or a full one (FCL)."], ["Which currencies do you quote in?", "USD, EUR, GBP, AED or INR."], ["Which languages do you reply in?", "English, Hindi or Gujarati."], SWATCH], more: ["jacquard", "damask", "upholstery", "contact"]
    }
  };
  window.JFURLS = window.JFURLS == null ? true : window.JFURLS;
  window.JFpath = r => window.JFROUTES[r][0];
  window.JFstart = () => {
    if (window.JFSSR) return window.JFSSR;
    if (!window.JFURLS) return "home";
    const p = location.pathname.replace(/index\.html$/, "").replace(/\/?$/, "/");
    return Object.keys(window.JFROUTES).find(r => window.JFROUTES[r][0] === p) || "home";
  };
  window.JFtitle = r => {
    document.title = window.JFROUTES[r][1];
    if (!window.JFURLS) return;
    const u = "https://jagannathfabrics.com" + window.JFpath(r);
    const set = (q, a, v) => { const e = document.querySelector(q); if (e) e.setAttribute(a, v); };
    set('link[rel="canonical"]', "href", u);
    set('meta[property="og:url"]', "content", u);
    set('meta[name="description"]', "content", window.JFROUTES[r][2]);
  };
  /* a real link that still changes page without a reload */
  window.JFlink = (r, setRoute) => ({
    href: window.JFURLS ? window.JFpath(r) : "#" + r,
    onClick: e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      setRoute(r);
    }
  });
  const h = React.createElement;
  const alt = d => `${d.n}, ${d.c.toLowerCase()} ${d.m.toLowerCase()} jacquard fabric by Jagannath Fabrics`;
  window.LandingPage = ({ route, setRoute }) => {
    const p = window.JFPAGES[route], by = Object.fromEntries(window.JFDATA.map(d => [d.r, d]));
    const link = (r, cls, txt) => h("a", { ...window.JFlink(r, setRoute), className: cls }, txt);
    const block = (ps, i) => ps[0].startsWith("- ") ? h("ul", null, ps.map(x => h("li", { key: x }, x.slice(2)))) : ps.map(x => h("p", { key: x }, x));
    const img = (id, s) => window.JFBASE + "img/" + id.toLowerCase() + s + ".webp";
    return h("div", { className: "page-enter lp" },
      h("section", null, h("div", { className: "container" },
        h("nav", { className: "lp-crumb", "aria-label": "Breadcrumb" }, link("home", undefined, "Home"), " / ", window.JFLABEL[route]),
        h("div", { className: "lp-top" },
          h("div", null,
            h("h1", null, p.h[0], " ", h("span", { className: "serif-italic", style: { color: "var(--accent)" } }, p.h[1])),
            h("p", { className: "lp-lead" }, p.lead),
            h("div", { className: "lp-btns" }, link("contact", "btn btn-primary", "Ask for a quote or swatch"), link("collection", "btn btn-ghost", "See all designs"))),
          h("img", { src: img(p.img, ""), alt: alt(by[p.img]), width: 1120, height: 1400, fetchpriority: "high" })))),
      h("div", { className: "container" }, h("dl", { className: "lp-facts" }, p.facts.map(f => h("div", { key: f[0] }, h("dt", null, f[0]), h("dd", null, f[1]))))),
      h("section", null, h("div", { className: "container lp-body" }, p.body.map((b, i) => h("div", { key: i }, h("h2", null, b[0]), block(b[1]))))),
      h("section", { className: "lp-designs", style: { background: "var(--cream-50)" } }, h("div", { className: "container" },
        h("h2", null, "Designs to start from"),
        h("div", { className: "lp-grid" }, p.designs.map(id => h("figure", { key: id },
          h("img", { src: img(id, "-s"), alt: alt(by[id]), loading: "lazy", width: 560, height: 700 }),
          h("figcaption", null, h("b", null, by[id].n), `${by[id].m} · ${by[id].c} · ${id}`)))))),
      h("section", { className: "lp-faq" }, h("div", { className: "container" },
        h("h2", null, "Questions buyers ask"),
        h("dl", null, p.faq.map(q => h(React.Fragment, { key: q[0] }, h("dt", null, q[0]), h("dd", null, q[1])))))),
      h("section", { className: "lp-more" }, h("div", { className: "container" },
        h("h2", null, "See also"),
        h("ul", null, p.more.map(r => h("li", { key: r }, link(r, undefined, window.JFLABEL[r])))))));
  };
})();
