# RAYVE Journal — writing brief (shared by both writers)

## Brand facts (the ONLY product/brand facts you may state)
- RAYVE (legal: The House of Rayve LLP), premium sunglasses brand from New Delhi, India. Site: www.houseofrayve.com. Instagram @houseofrayve.
- Tagline "Own the energy". Line "Premium, in the everyday."
- Idea: take eyewear forms people already recognise and shift them through proportion, detail, contrast and attitude. "The familiar, seen differently."
- Symbol: the bull. "Not aggression — control." Precision, vision, presence. The logo's horns, bridge and face (the horns = strength, presence, controlled confidence; the connecting line = the bridge of glasses; sculpted cuts = the bull's face).
- Brand voice: precise, effortless, progressive, confident. Short, considered sentences. Premium without trying too hard. No hype, no exclamation marks, no emojis.
- Collection (3 frames, all sunglasses):
  - FIERO — ₹3,999. Rimless rectangle. Tagline "Defined by what it leaves out." Softly contoured lenses, minimal metallic detailing, spring hinges, UV400 lenses (blocks 100% UVA & UVB). Weight 30 g. Medium fit. Lens 57 mm, lens height 38.5 mm, bridge 17 mm, temple 140 mm. Suits round, oval and heart faces. 4 colourways: Bronze & Tortoise / Brown Gradient; Gold & Black / Black; Silver & Black / Blue Gradient; Gunmetal & Black / Grey Gradient. Care: avoid pressing directly on the rimless lenses.
  - BRAVO — ₹2,499. Acetate, faceted geometric full-rim frame. Tagline "Bold in form. Distinctive by design." Sculpted edges, pronounced proportions, metallic accents, orange-tinted lenses. Scratch-resistant polycarbonate lenses with UV400. Unisex. 38.5 g. Frame width 146 mm, lens 51 mm, lens height 47 mm, bridge 21 mm, temple 147 mm. 2 colourways: Transparent / Orange; Blue / Orange.
  - NOBEL — ₹2,999. Slim metal frame, softly angular octagon lenses, gold-tone. Tagline "A familiar silhouette, sharpened through proportion and detail." Polycarbonate lenses, UV400 (every RAYVE sunglass lens blocks 100% UVA and UVB). Unisex. 27.3 g. Frame width 138 mm, lens 52 mm, lens height 34 mm, bridge 19 mm, temple 140 mm. 4 colourways: Gold / Black; Gold / Grey; Black / Blue Gradient; Silver / Champagne.
- RAYVE signature hinges with the horns marked on the frame.
- Buying: ships across India; free shipping when you pay online; cash on delivery with ₹99 shipping in Delhi NCR and ₹149 elsewhere; dispatched within 24 hours; product page shows delivery date for your PIN code. Returns/exchange of unworn frames within 7 days of delivery. Care: clean with the RAYVE microfiber cloth, store in the case, don't leave in hot cars.

## Never claim
- Polarized lenses (RAYVE lenses are NOT polarized — say so honestly where relevant, e.g. "RAYVE lenses are UV400, not polarized").
- Any warranty length, certification body, prescription/Rx option, "handmade", "Italian", "titanium", celebrity wear, awards, sales numbers, ratings or reviews.
- Medical claims beyond widely accepted basics (UV can harm eyes; UV400 blocks UVA/UVB; polarization cuts glare not UV). No invented statistics; if you cite a general fact keep it general ("India's UV index regularly reaches very high levels in summer") — no fake numbers or study citations.
- Named competitor criticism. You may mention well-known style archetypes (aviator, wayfarer-style square, cat-eye, round, octagon, shield) but not other brands' product names. Don't name competitor brands at all.

## SEO rules
- Indian English, ₹ prices, Indian context (Delhi/Mumbai summer, monsoon, highways, beaches like Goa, weddings, college, office).
- Each post 900–1,300 words of body text. Primary keyword in: title, first 100 words, one h2, meta description. Use 2–4 natural secondary keywords.
- Scannable: an intro of 2–3 short paragraphs, then h2 sections, lists/tables where they help. End with a short "The RAYVE take" / closing section that links naturally to the relevant product(s) or /shop.
- Internal links: use markdown links inside text, ONLY these paths: /shop, /product/fiero, /product/bravo, /product/nobel, /about, /shipping-policy, /refund-policy, /contact, and /journal/<slug> of other posts in the list below. 3–6 internal links per post.
- 3–5 FAQ entries per post (real questions people search; answers 1–3 sentences, factual).

## All 10 posts (slugs are fixed; link between them where natural)
1. premium-sunglasses-india — "premium sunglasses India" (what actually makes a pair premium; how to judge under ₹4,000)
2. uv400-vs-polarized-sunglasses — "UV400 vs polarized sunglasses" (+ how to check if sunglasses really have UV protection)
3. sunglasses-for-face-shape — "sunglasses for face shape" (round/oval/square/heart/diamond; men and women)
4. rimless-sunglasses-guide — "rimless sunglasses" (men/women, pros/cons, how to style, care) → Fiero
5. octagon-sunglasses — "octagon sunglasses" / geometric metal sunglasses, how to style → Nobel
6. acetate-vs-metal-sunglasses — "acetate vs metal sunglasses" (frame materials: acetate, metal, plastic/TR90, rimless; weight, feel, durability) → Bravo + Nobel + Fiero
7. sunglasses-for-indian-summer — "best sunglasses for Indian summer" (heat, UV, driving, lens colours, sweat, storage in hot cars)
8. sunglasses-trends-2026 — "sunglasses trends 2026" (rimless/minimal, geometric, tinted/coloured lenses, slim metal, statement acetate)
9. how-to-clean-sunglasses — "how to clean sunglasses" (and care, storage, what not to use, hinges)
10. rayve-the-story — brand query post. Other businesses share the name "Rayve" (a skincare label, a UK sunglasses label, an energy company), so this post must make the entity unmistakable: use "House of Rayve", "RAYVE sunglasses", "RAYVE eyewear India", "New Delhi" and "houseofrayve.com" naturally (several times, not stuffed). Never name or mention the other businesses. Title e.g. "RAYVE by House of Rayve: The Story Behind India’s Bull-Marked Sunglasses". metaTitle must start with "RAYVE" and contain "House of Rayve". Cover who we are, why the name, the bull, the three frames, how to buy, where to find us (Instagram @houseofrayve). FAQ includes "Is RAYVE an Indian brand?", "What is House of Rayve?", "Where can I buy RAYVE sunglasses?", "Are RAYVE sunglasses UV protected?".

## Output format (JavaScript module, plain JS, no TypeScript)
```js
// Journal posts <n>–<m> (see BRIEF.md)
export const POSTS_X = [
  {
    slug: "…",
    title: "…",            // H1, ≤ 70 chars, natural, contains primary keyword
    metaTitle: "…",        // ≤ 60 chars, used as <title> (site appends " · RAYVE")
    description: "…",      // meta description 140–155 chars, contains keyword
    keyword: "…",
    date: "2026-12-02",
    readMinutes: 6,
    cover: "…", coverAlt: "…",   // use the cover given to you
    excerpt: "…",          // 1–2 sentences for the journal list
    body: [
      { type: "p", text: "Text with an [internal link](/shop)." },
      { type: "h2", text: "…" },
      { type: "h3", text: "…" },
      { type: "ul", items: ["…", "…"] },
      { type: "ol", items: ["…"] },
      { type: "table", head: ["…", "…"], rows: [["…", "…"]] },
      { type: "quote", text: "…" },
      { type: "product", slug: "fiero", note: "One line on why this frame fits this post." },
    ],
    faq: [{ q: "…", a: "…" }],
    related: ["slug", "slug"],   // 2–3 other post slugs
  },
];
```
Text is plain (no HTML, no **bold**); only markdown links [text](/path). Use straight double quotes for JS strings; escape inner quotes or use typographic ’ “ ” inside text. Include 1–2 "product" blocks per post where relevant (not forced in purely informational spots).
