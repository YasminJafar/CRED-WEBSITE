# CRED Website Clone

A pixel-perfect frontend clone of the CRED website built with pure HTML, CSS, and JavaScript. Dark premium theme, gold gradients, smooth animations, and fully responsive layout.

---

## Project Structure

```
cred-clone/
├── index.html    # Page structure & all sections
├── style.css     # Styling, animations, responsive layout
├── app.js        # Scroll effects, counters, mobile menu
└── README.md     # You are here
```

---

## Getting Started

**Option 1 — Open directly**
Just double-click `index.html`. It opens in your browser with no setup required.

**Option 2 — Live Server (recommended)**
1. Open the folder in VS Code
2. Install the **Live Server** extension (by Ritwick Dey)
3. Right-click `index.html` → **Open with Live Server**
4. Your browser auto-refreshes on every save

---

## Sections

| Section | Description |
|---|---|
| Navbar | Fixed top bar, goes frosted-glass on scroll, hamburger on mobile |
| Hero | Fullscreen dark layout with floating credit card, coins badge, and mouse parallax |
| About | Trust stats with animated number counters |
| Features | 6 feature cards — bill payments, coins, credit score, UPI, cashback, rewards |
| NeoPOP UI | Glassmorphism cards showcasing the design style |
| Security | 4 security pillars with icons — encryption, 2FA, monitoring, RBI compliance |
| Testimonials | App Store & Play Store ratings + 3 member review cards |
| CTA Banner | Download prompt with dual CTA buttons |
| Footer | 4-column links, social icons, legal info |

---

## Tech Used

- **HTML5** — semantic structure
- **CSS3** — custom properties, flexbox, grid, keyframe animations, glassmorphism
- **Vanilla JavaScript** — IntersectionObserver for scroll reveal, animated counters, parallax, mobile menu

No frameworks. No dependencies. No build step.

---

## Key Design Choices

- **Color palette** — `#0a0a0a` background with `#c9a84c` gold accent
- **Fonts** — Syne (headings) + DM Sans (body) via Google Fonts
- **Animations** — CSS keyframes for floating card; JS IntersectionObserver for staggered reveal
- **Glassmorphism** — `backdrop-filter: blur()` + semi-transparent borders on NeoPOP cards
- **Responsive** — breakpoints at 1100px, 900px, and 480px

---

## Customization

**Change the gold accent color**
Open `style.css` and update the CSS variable at the top:
```css
:root {
  --gold:    #c9a84c;
  --gold-lt: #f0c96b;
}
```

**Add a new section**
1. Add the HTML block in `index.html`
2. Add `.reveal` class to elements you want to animate in
3. Style it in `style.css` — the scroll reveal runs automatically

**Change member stats**
Find the `.stat-card` blocks in `index.html` and update the `data-target` attribute:
```html
<h3 class="counter" data-target="12">0</h3>
```

---

## Browser Support

Works in all modern browsers — Chrome, Firefox, Safari, Edge.
`backdrop-filter` (glassmorphism) requires Chrome 76+, Safari 9+, or Firefox 103+.

---

## License

This project is for educational and portfolio purposes only.
CRED is a trademark of Dreamplug Technologies Pvt. Ltd.
