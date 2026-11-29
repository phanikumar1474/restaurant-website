# 🍛 Prabhas Gari Vindhu — Luxury Static Restaurant Website

> **"A Taste of Tradition"** — A royal, production-ready static restaurant website inspired by authentic Andhra culinary heritage. Recreated with pixel-level fidelity from the design reference and powered by the restaurant's authentic original menu.

**Zero Backend Required**: This is a 100% self-contained static website. You do **not** need Node.js, Express, MongoDB, or any server running. You can simply double-click `index.html` to open it in any browser!

---

## 📋 Complete Original Menu Included

### 1. 🥣 Soups
- **Manchow Soup** (Veg / Chicken) — ₹179 / ₹199
- **Hot & Sour Soup** (Veg / Chicken) — ₹179 / ₹199
- **Lemon Coriander Soup** (Veg / Chicken) — ₹179 / ₹199
- **Sweet Corn Soup** (Veg / Chicken) — ₹179 / ₹199

### 2. 🥗 Starters (Veg)
- **Crispy Corn** — ₹229
- **Paneer 65** — ₹259
- **Baby Corn 65** — ₹239
- **Paneer Majestic** — ₹269
- **Chilli Paneer** — ₹259
- **Chilli BabyCorn** — ₹229

### 3. 🍗 Starters (Non-Veg)
- **Chicken 65** — ₹349
- **Chilli Chicken** — ₹339
- **Chicken Majestic** — ₹379
- **Chicken 555** — ₹349
- **Chicken Lollipop** — ₹349
- **Drum Stick Chicken** — ₹349
- **Dragon Chicken** — ₹369

### 4. 🥘 Main Course & Andhra Specials
- **Nalla Miriyala Natu Kodi** — ₹309
- **Rayalaseema Kodi Vepudu** — ₹299
- **Konaseema Kodi Vepudu** — ₹309
- **Chitti Royyalu Vepudu** — ₹339
- **Iccumool Kodi Wings** — ₹339
- **Pachimirchi Kodi Vepudu** — ₹329
- **Mamsam Ghee Roast (Masam Ghee Roast)** — ₹419
- **Karivepaku Kodi Vepudu** — ₹289
- **Stuffed Crab** — ₹349
- **Mutton Curry** — ₹449
- **Mutton Fry** — ₹449
- **Prawn Curry** — ₹479
- **Prawn Fry** — ₹479
- **Fish Curry** — ₹429
- **Fish Fry** — ₹399

### 5. 🍚 Biryani & Pulao
- **Chicken Biryani** — ₹299
- **Mutton Biryani** — ₹449
- **Veg Biryani** — ₹249
- **Mixed Pulao** — ₹589
- **Chicken Dum Pulav** — ₹349
- **Prawn Pulav** — ₹449

### 6. 🍢 Tandoori & Kebabs
- **Tandoori Chicken** — Half: ₹389 / Full: ₹559
- **Tangdi Kabab** — ₹329
- **Paneer Tikka** — ₹259
- **Mushroom Tikka** — ₹289
- **Malai Paneer Tikka** — ₹299
- **Tandoori Gobi** — ₹259
- **Tandoori Broccoli** — ₹319
- **Lehsuni / Lcami Kabab** — ₹359
- **Hariyali Kabab** — ₹359
- **Malai Tikka** — ₹379
- **Chicken Tikka** — ₹299
- **Fish Tikka** — ₹399
- **Tandoori Prawn** — ₹449

### 7. 🍚 Rice Specials
- **Fried Rice** (Veg / Egg / Chicken / Mixed) — ₹189 / ₹209 / ₹249 / ₹349
- **Jeera Rice** — ₹199
- **Plain Rice** — ₹99
- **Curd Rice** — ₹149
- **Plain Curd** — ₹49
- **Sambar Rice** — ₹149
- **Chicken Sambar Rice** — ₹249

---

## 📄 Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, highlights, story teaser, signature dishes, category tiles, gallery + review teasers |
| About | `about.html` | Story, live counters, promise, "how every dish is made" timeline, regions, experience |
| Menu | `menu.html` | All 58 dishes grouped by category, sticky tabs, search, veg filter, sort, dish popups, printed menu card |
| Specialities | `specialities.html` | 4 signature spotlights, cooking techniques, Andhra specials grid |
| Gallery | `gallery.html` | Category chips, masonry grid, full-screen lightbox |
| Reviews | `reviews.html` | Rating summary, auto-rotating slider, all reviews |
| Contact | `contact.html` | Info cards, WhatsApp reservation form, live map, FAQ accordion |

## ✨ Animation system (`css/pages.css` + `js/main.js`)
- Page fade-in / fade-out between pages, scroll-progress bar, back-to-top button
- Scroll reveal: elements fade/slide **in** when they enter the screen and **out** when they leave
- Hero: staggered text entrance, floating dish, rotating ring, drifting glow, gold particles
- Hover: card lift + glow, 3D tilt, image zoom, button shimmer + ripple, nav underline, icon spins
- Count-up numbers, letter-by-letter page titles, parallax banners, marquee, FAQ accordion
- Respects `prefers-reduced-motion`

## 📂 Structure
```text
index.html  about.html  menu.html  specialities.html  gallery.html  reviews.html  contact.html
css/style.css   (original theme)   css/pages.css (new pages + animations)
js/data.js      (menu + gallery data — edit prices/dishes here, every page updates)
js/main.js      (shared animations, modals, lightbox, slider, form)
js/menu.js  js/gallery.js
assets/images/  menu2.jpeg
```
Open `index.html` directly — no server needed.
