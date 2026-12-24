:root {
  --bg: #07090e;
  --bg-soft: #0a0e15;
  --card: #0d121b;
  --card-2: #111826;
  --line: rgba(148, 163, 184, 0.14);
  --line-strong: rgba(148, 163, 184, 0.26);
  --text: #f2f6fb;
  --muted: #aab4c2;
  --dim: #8b96a7;
  --cyan: #dc2626;
  --blue: #dc2626;
  --red: #dc2626;
  --red-bright: #ff5b68;
  --font-sans: "Space Grotesk", "Segoe UI", system-ui, -apple-system, sans-serif;
  --font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  --radius: 20px;
  --radius-sm: 12px;
  --max: 1180px;
  --shadow: 0 30px 90px -50px rgba(0, 0, 0, 0.95);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 96px;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-width: 320px;
  overflow-x: hidden;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body.menu-open {
  overflow: hidden;
}

::selection {
  background: rgba(220, 38, 38, 0.32);
  color: #ffffff;
}

h1,
h2,
h3,
h4,
p,
dl,
dd,
dt,
figure {
  margin: 0;
}

ul,
ol {
  margin: 0;
  padding: 0;
}

ul,
ol {
  list-style: none;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea,
select {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
}

img,
svg {
  display: block;
  max-width: 100%;
}

:focus-visible {
  outline: 2px solid var(--cyan);
  outline-offset: 3px;
}

:focus:not(:focus-visible) {
  outline: none;
}

strong {
  color: #ffffff;
  font-weight: 600;
}

hr {
  border: 0;
  border-top: 1px solid var(--line);
  margin: 0;
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: #07090e;
}

::-webkit-scrollbar-thumb {
  background: #1b2432;
  border: 3px solid #07090e;
  border-radius: 999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #2b384b;
}

.skip-link {
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 1000;
  padding: 12px 18px;
  border-radius: 999px;
  background: var(--cyan);
  color: #05080d;
  font-size: 0.9rem;
  font-weight: 700;
  transform: translateY(-160%);
  transition: transform 0.2s ease;
}

.skip-link:focus {
  transform: translateY(0);
}

.progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 300;
  height: 2px;
  pointer-events: none;
}

.progress span {
  display: block;
  width: 100%;
  height: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  background: linear-gradient(90deg, var(--red), var(--cyan) 55%, var(--blue));
  box-shadow: 0 0 18px rgba(220, 38, 38, 0.65);
}

.bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(circle at 12% -8%, rgba(220, 38, 38, 0.11), transparent 34%),
    radial-gradient(circle at 92% 4%, rgba(220, 38, 38, 0.1), transparent 32%),
    radial-gradient(circle at 50% 110%, rgba(220, 38, 38, 0.07), transparent 42%),
    var(--bg);
}

.bg-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.7;
}

.bg-glow--cyan {
  top: -28vw;
  left: -18vw;
  width: 70vw;
  height: 70vw;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.16), transparent 66%);
}

.bg-glow--blue {
  top: 20%;
  right: -30vw;
  width: 60vw;
  height: 60vw;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.14), transparent 66%);
}

.bg-glow--red {
  bottom: -30vw;
  left: 25%;
  width: 60vw;
  height: 60vw;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.1), transparent 66%);
}

.bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px);
  background-size: 68px 68px;
  mask-image: radial-gradient(ellipse at 50% 0%, #000 0%, transparent 72%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 0%, #000 0%, transparent 72%);
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid transparent;
  background: rgba(7, 9, 14, 0.72);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition: background 0.3s ease, border-color 0.3s ease;
}

.site-header.is-scrolled {
  border-bottom-color: var(--line);
  background: rgba(7, 9, 14, 0.92);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 16px 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid rgba(220, 38, 38, 0.45);
  border-radius: 12px;
  background:
    linear-gradient(145deg, rgba(220, 38, 38, 0.16), rgba(220, 38, 38, 0.06)),
    #0b1018;
  color: var(--cyan);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1;
  box-shadow: inset 0 0 22px -12px rgba(220, 38, 38, 0.9);
  transform: rotate(-2deg);
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.brand:hover .brand-mark {
  border-color: rgba(220, 38, 38, 0.85);
  box-shadow: inset 0 0 26px -8px rgba(220, 38, 38, 0.95), 0 0 26px -14px rgba(220, 38, 38, 0.9);
  transform: rotate(2deg) translateY(-1px);
}

.brand-text {
  display: flex;
  flex-direction: column;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.01em;
}

.brand-text small {
  margin-top: 3px;
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 400;
  letter-spacing: 0.08em;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.desktop-nav a {
  position: relative;
  padding: 10px 13px;
  border-radius: 999px;
  color: var(--muted);
  font-size: 0.86rem;
  font-weight: 500;
  transition: color 0.2s ease, background 0.2s ease;
}

.desktop-nav a::after {
  position: absolute;
  right: 13px;
  bottom: 5px;
  left: 13px;
  height: 1px;
  background: var(--cyan);
  content: "";
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.25s ease;
}

.desktop-nav a:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.035);
}

.desktop-nav a:hover::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.header-cta {
  padding: 10px 18px;
  font-size: 0.8rem;
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 5px;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.menu-toggle span {
  display: block;
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--text);
  transition: transform 0.25s ease, opacity 0.2s ease;
}

.menu-toggle:hover {
  border-color: rgba(220, 38, 38, 0.6);
  background: rgba(220, 38, 38, 0.06);
}

.menu-toggle[aria-expanded="true"] span:first-child {
  transform: translateY(3.5px) rotate(45deg);
}

.menu-toggle[aria-expanded="true"] span:last-child {
  transform: translateY(-3.5px) rotate(-45deg);
}

.mobile-menu {
  position: absolute;
  top: 100%;
  right: 0;
  left: 0;
  display: none;
  flex-direction: column;
  gap: 18px;
  padding: 24px;
  border-bottom: 1px solid var(--line);
  background: rgba(7, 9, 14, 0.98);
  visibility: hidden;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-10px);
  transition: opacity 0.22s ease, transform 0.22s ease, visibility 0.22s ease;
}

.mobile-menu nav {
  display: flex;
  flex-direction: column;
}

.mobile-menu nav a {
  padding: 14px 4px;
  border-bottom: 1px solid var(--line);
  color: var(--text);
  font-size: 1.1rem;
  font-weight: 600;
}

.mobile-menu nav a:last-child {
  border-bottom: 0;
}

.mobile-menu .btn {
  width: 100%;
}

.mobile-menu.is-open {
  visibility: visible;
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 14px 24px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.01em;
  white-space: nowrap;
  transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn:active {
  transform: translateY(0);
}

.btn--primary {
  background: linear-gradient(135deg, #dc2626 0%, #dc2626 100%);
  color: #05080d;
  box-shadow:
    0 16px 44px -22px rgba(220, 38, 38, 0.95),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
}

.btn--primary:hover {
  background: linear-gradient(135deg, #ff6b6b 0%, #dc2626 100%);
  box-shadow:
    0 22px 58px -22px rgba(220, 38, 38, 1),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
}

.btn--ghost {
  border-color: var(--line-strong);
  background: rgba(255, 255, 255, 0.03);
  color: var(--text);
}

.btn--ghost:hover {
  border-color: rgba(220, 38, 38, 0.7);
  background: rgba(220, 38, 38, 0.07);
  color: #ffb3b3;
}

.btn--small {
  padding: 10px 18px;
  font-size: 0.79rem;
}

.btn--small:hover {
  transform: translateY(-1px);
}

.tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.2;
  text-transform: uppercase;
  white-space: nowrap;
}

.tag--red {
  border-color: rgba(220, 38, 38, 0.5);
  background: rgba(220, 38, 38, 0.1);
  color: #ff9aa2;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 24px;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  padding-bottom: 3px;
  border-bottom: 1px solid rgba(220, 38, 38, 0.35);
  color: var(--cyan);
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.2s ease, border-color 0.2s ease;
}

.text-link span {
  transition: transform 0.2s ease;
}

.text-link:hover {
  border-color: var(--cyan);
  color: #ff8a8a;
}

.text-link:hover span {
  transform: translate(3px, -3px);
}

.fine {
  color: var(--dim);
  font-size: 0.78rem;
  line-height: 1.6;
}

.section {
  position: relative;
  padding: 112px 0;
  scroll-margin-top: 84px;
}

.section-head {
  max-width: 960px;
  margin: 0 auto 52px;
  padding: 0 24px;
}

.section-index {
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  line-height: 1.4;
  text-transform: uppercase;
}

.section-title {
  max-width: 1000px;
  margin: 18px 0 20px;
  font-size: clamp(2.2rem, 5.2vw, 4.4rem);
  font-weight: 600;
  letter-spacing: -0.045em;
  line-height: 1.01;
}

.section-title em {
  color: var(--cyan);
  font-family: var(--font-serif);
  font-size: 1.08em;
  font-weight: 400;
  letter-spacing: -0.02em;
}

.section-lede {
  max-width: 680px;
  color: var(--muted);
  font-size: 1.04rem;
  line-height: 1.7;
}

.mini-label {
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  line-height: 1.4;
  text-transform: uppercase;
}

.panel {
  position: relative;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.035), transparent 42%),
    linear-gradient(180deg, rgba(17, 24, 38, 0.96), rgba(10, 14, 21, 0.96));
  box-shadow: var(--shadow);
}

.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: min(860px, calc(100vh - 72px));
  padding: 72px 0 120px;
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.92fr);
  align-items: center;
  gap: 56px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}

.hero-copy {
  position: relative;
  z-index: 2;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 26px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 1.4;
  text-transform: uppercase;
}

.status-dot {
  position: relative;
  display: inline-block;
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--cyan);
  box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.6);
}

.status-dot::after {
  position: absolute;
  inset: -4px;
  border: 1px solid rgba(220, 38, 38, 0.5);
  border-radius: 50%;
  content: "";
  animation: pulse 2.4s ease-out infinite;
}

@keyframes pulse {
  0% {
    opacity: 0.9;
    transform: scale(0.7);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(1.5);
  }
}

.hero-title {
  font-size: clamp(3rem, 7.2vw, 6.4rem);
  font-weight: 700;
  letter-spacing: -0.06em;
  line-height: 0.9;
}

.hero-name {
  display: block;
}

.hero-name--serif {
  margin-top: 0.06em;
  color: #ffe4e4;
  font-family: var(--font-serif);
  font-size: 1.04em;
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 0.98;
}

.hero-line {
  display: block;
  margin-top: 24px;
  color: #b9c5d3;
  font-size: clamp(1.45rem, 3.2vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.035em;
  line-height: 1.16;
}

.hero-line em {
  color: var(--cyan);
  font-family: var(--font-serif);
  font-size: 1.12em;
  font-weight: 400;
}

.hero-lede {
  max-width: 570px;
  margin-top: 26px;
  color: var(--muted);
  font-size: 1.04rem;
  line-height: 1.75;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  max-width: 640px;
  margin-top: 32px;
}

.hero-stat {
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.025);
}

.hero-stat-label {
  display: block;
  margin-bottom: 5px;
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  line-height: 1.3;
  text-transform: uppercase;
}

.hero-stat-value {
  display: block;
  color: var(--text);
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.35;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.hero-note {
  margin-top: 22px;
  color: var(--dim);
  font-size: 0.78rem;
  line-height: 1.6;
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 440px;
}

.k-badge {
  position: relative;
  display: grid;
  place-items: center;
  width: min(390px, 82%);
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid rgba(220, 38, 38, 0.35);
  border-radius: 34px;
  background:
    radial-gradient(circle at 30% 20%, rgba(220, 38, 38, 0.2), transparent 42%),
    radial-gradient(circle at 82% 84%, rgba(220, 38, 38, 0.18), transparent 46%),
    linear-gradient(150deg, #101827, #080b11 68%);
  box-shadow:
    0 40px 100px -50px rgba(220, 38, 38, 0.9),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
  transform: rotate(2deg);
  isolation: isolate;
}

.k-badge__pixels {
  position: absolute;
  inset: 0;
  opacity: 0.5;
  background-image:
    linear-gradient(rgba(220, 38, 38, 0.13) 1px, transparent 1px),
    linear-gradient(90deg, rgba(220, 38, 38, 0.13) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(circle at 50% 48%, #000 10%, transparent 72%);
  -webkit-mask-image: radial-gradient(circle at 50% 48%, #000 10%, transparent 72%);
}

.k-badge::before {
  position: absolute;
  top: 16%;
  left: 50%;
  width: 62%;
  height: 62%;
  border: 1px solid rgba(220, 38, 38, 0.2);
  border-radius: 50%;
  content: "";
  box-shadow: 0 0 80px rgba(220, 38, 38, 0.16);
  transform: translate(-50%, -50%);
}

.k-badge__letter {
  position: relative;
  z-index: 2;
  background: linear-gradient(180deg, #ffffff 10%, #ff6b6b 58%, #b91c1c 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-size: clamp(9rem, 20vw, 15rem);
  font-weight: 700;
  letter-spacing: -0.12em;
  line-height: 0.75;
  filter: drop-shadow(0 0 34px rgba(220, 38, 38, 0.38));
}

.k-badge__corner {
  position: absolute;
  top: 22px;
  right: 22px;
  width: 0;
  height: 0;
  border-top: 22px solid var(--red);
  border-right: 22px solid transparent;
  opacity: 0.9;
  clip-path: polygon(0 0, 100% 0, 100% 100%);
}

.k-badge__tag,
.k-badge__sub {
  position: absolute;
  z-index: 3;
  color: #ffe4e4;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-transform: uppercase;
}

.k-badge__tag {
  bottom: 24px;
  left: 24px;
  padding: 7px 10px;
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 999px;
  background: rgba(7, 9, 14, 0.68);
  backdrop-filter: blur(8px);
}

.k-badge__sub {
  bottom: 26px;
  right: 24px;
  color: var(--dim);
  text-align: right;
}

.float-chip {
  position: absolute;
  z-index: 4;
  padding: 9px 13px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(7, 9, 14, 0.82);
  box-shadow: 0 16px 40px -24px #000;
  color: #ffe4e4;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  line-height: 1.2;
  text-transform: uppercase;
  backdrop-filter: blur(12px);
  animation: float 7s ease-in-out infinite;
}

.float-chip--1 {
  top: 7%;
  left: -4%;
  animation-delay: -1.2s;
}

.float-chip--2 {
  right: -2%;
  bottom: 14%;
  animation-delay: -3.4s;
}

.float-chip--3 {
  top: 55%;
  left: -9%;
  animation-delay: -5.1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-12px);
  }
}

.scroll-cue {
  position: absolute;
  bottom: 26px;
  left: 50%;
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  transform: translateX(-50%);
  transition: color 0.2s ease;
}

.scroll-cue:hover {
  color: var(--cyan);
}

.scroll-cue__line {
  position: relative;
  display: block;
  width: 52px;
  height: 1px;
  overflow: hidden;
  background: var(--line-strong);
}

.scroll-cue__line::after {
  position: absolute;
  top: 0;
  left: -60%;
  width: 60%;
  height: 100%;
  background: var(--cyan);
  content: "";
  animation: cue-line 2.2s ease-in-out infinite;
}

@keyframes cue-line {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(180%);
  }
}

.about-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(320px, 0.88fr);
  align-items: start;
  gap: 32px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}

.about-copy p {
  margin-bottom: 20px;
  color: #b9c4d1;
  font-size: 1.01rem;
  line-height: 1.8;
}

.about-copy p:first-child {
  margin-top: 0;
}

.about-copy strong {
  color: #ffffff;
}

.fact-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 28px;
  margin-top: 30px;
  border-top: 1px solid var(--line);
}

.fact-list li {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: 0.86rem;
}

.fact-list li span {
  flex-shrink: 0;
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  line-height: 1.6;
  text-transform: uppercase;
}

.code-card {
  overflow: hidden;
  padding: 0;
}

.code-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  line-height: 1.4;
  text-transform: uppercase;
}

.code-card__head span:last-child {
  color: var(--dim);
}

.code-card pre {
  margin: 0;
  padding: 22px 20px 26px;
  overflow-x: auto;
  background:
    radial-gradient(circle at 100% 0%, rgba(220, 38, 38, 0.08), transparent 40%),
    #07090e;
  color: #c7d2df;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  line-height: 1.85;
}

.code-card__foot {
  padding: 18px;
  border-top: 1px solid var(--line);
  color: var(--cyan);
  font-family: var(--font-serif);
  font-size: 1.35rem;
  line-height: 1.3;
}

.fact-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 34px auto 0;
  padding: 0 24px;
}

.fact-strip__item {
  padding-top: 20px;
  border-top: 1px solid rgba(220, 38, 38, 0.4);
}

.fact-strip__num {
  color: var(--red-bright);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.12em;
}

.fact-strip__item h3 {
  margin: 14px 0 7px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.fact-strip__item p {
  color: var(--muted);
  font-size: 0.86rem;
  line-height: 1.6;
}

.gaming-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 24px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
  align-items: stretch;
}

.gaming-card {
  display: flex;
  flex-direction: column;
  padding: 30px;
}

.gaming-card__top {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gaming-card h3 {
  margin: 28px 0 14px;
  font-size: clamp(2.1rem, 4.4vw, 3.4rem);
  font-weight: 700;
  letter-spacing: -0.05em;
  line-height: 1;
}

.gaming-card__lede {
  color: var(--muted);
  font-size: 0.98rem;
  line-height: 1.75;
}

.stats-list {
  margin: 26px 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.stats-list > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  padding: 15px 0;
  border-bottom: 1px solid var(--line);
}

.stats-list > div:last-child {
  border-bottom: 0;
}

.stats-list dt {
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.14em;
  line-height: 1.5;
  text-transform: uppercase;
}

.stats-list dd {
  color: var(--text);
  font-size: 0.94rem;
  font-weight: 600;
  line-height: 1.4;
  text-align: right;
}

.gaming-card > .text-link {
  margin-top: 6px;
}

.gaming-card > .fine {
  margin-top: 14px;
}

.calculator {
  padding: 30px;
}

.calculator__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.calculator__head h3 {
  margin-top: 8px;
  font-size: clamp(1.65rem, 3vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.tnt-mark {
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  flex-shrink: 0;
  border: 1px solid rgba(220, 38, 38, 0.55);
  border-radius: 13px;
  background: rgba(220, 38, 38, 0.11);
  color: #ff9aa2;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  transform: rotate(4deg);
}

.calculator__note {
  margin: 18px 0 26px;
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.7;
}

.calc-form {
  display: grid;
  gap: 20px;
}

.field__label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 7px;
}

.field__label label {
  color: var(--muted);
  font-size: 0.84rem;
  font-weight: 500;
}

.field__label output {
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.78rem;
}

input[type="range"] {
  display: block;
  width: 100%;
  height: 24px;
  margin: 0;
  padding: 0;
  accent-color: var(--cyan);
  cursor: pointer;
}

input[type="range"]:focus-visible {
  outline-offset: 6px;
}

.calc-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 2px;
}

.calc-output {
  margin-top: 26px;
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.calc-meter {
  width: 100%;
  height: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: #141b26;
}

.calc-meter span {
  display: block;
  width: 64%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--red), #ff6b6b 45%, var(--cyan));
  box-shadow: 0 0 24px -6px rgba(220, 38, 38, 0.8);
  transition: width 0.35s ease;
}

.calc-readout {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.calc-readout p {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  color: var(--muted);
  font-size: 0.9rem;
}

.calc-readout strong {
  color: var(--text);
  font-size: 0.98rem;
  text-align: right;
}

#calc-status {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.tinkering-strip {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 32px;
  align-items: center;
  width: 100%;
  max-width: var(--max);
  margin: 24px auto 0;
  padding: 30px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background:
    linear-gradient(120deg, rgba(220, 38, 38, 0.08), transparent 40%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent 50%),
    var(--card);
}

.tinkering-strip h3 {
  margin-top: 10px;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
}

.tinkering-strip > p:last-child {
  color: var(--muted);
  font-size: 0.95rem;
  line-height: 1.75;
}

.marquee {
  width: 100%;
  max-width: var(--max);
  margin: 0 auto 44px;
  padding: 18px 0;
  overflow: hidden;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}

.marquee__track {
  display: flex;
  width: max-content;
  animation: marquee 36s linear infinite;
}

.marquee:hover .marquee__track,
.marquee:focus-within .marquee__track {
  animation-play-state: paused;
}

.marquee__list {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 34px;
  padding-right: 34px;
}

.marquee__list li {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
  color: #d6deea;
  font-size: 1.02rem;
  font-weight: 500;
  letter-spacing: -0.01em;
}

.marquee__list li span {
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.2;
  text-transform: uppercase;
}

@keyframes marquee {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}

.skill-card {
  display: flex;
  flex-direction: column;
  min-height: 224px;
  padding: 24px;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.skill-card:hover {
  transform: translateY(-5px);
  border-color: rgba(220, 38, 38, 0.36);
  box-shadow:
    0 30px 80px -50px rgba(220, 38, 38, 0.8),
    var(--shadow);
}

.skill-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.skill-index {
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.1em;
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 0.57rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  line-height: 1.2;
  text-transform: uppercase;
  white-space: nowrap;
}

.badge--daily {
  border-color: rgba(220, 38, 38, 0.35);
  background: rgba(220, 38, 38, 0.09);
  color: #ff9aa2;
}

.badge--learning {
  border-color: rgba(220, 38, 38, 0.4);
  background: rgba(220, 38, 38, 0.1);
  color: #ffb3b3;
}

.badge--stated {
  border-color: var(--line-strong);
  background: rgba(255, 255, 255, 0.035);
  color: var(--muted);
}

.badge--listed {
  border-color: var(--line);
  background: rgba(255, 255, 255, 0.02);
  color: var(--dim);
}

.skill-card h3 {
  margin: 28px 0 10px;
  font-size: 1.55rem;
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
}

.skill-card p {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.7;
}

.skills-note {
  max-width: 900px;
  margin: 24px auto 0;
  padding: 0 24px;
}

.bento {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto 32px;
  padding: 0 24px;
}

.bento-card {
  position: relative;
  overflow: hidden;
  padding: 28px;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.bento-card::after {
  position: absolute;
  top: -60%;
  right: -20%;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.12), transparent 68%);
  content: "";
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.bento-card:hover {
  transform: translateY(-5px);
  border-color: rgba(220, 38, 38, 0.34);
  box-shadow:
    0 30px 90px -55px rgba(220, 38, 38, 0.85),
    var(--shadow);
}

.bento-card:hover::after {
  opacity: 1;
  transform: scale(1.2);
}

.bento-card--wide {
  grid-column: span 2;
}

.bento-num {
  position: absolute;
  top: 22px;
  right: 24px;
  color: var(--red-bright);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
}

.bento-card h3 {
  max-width: 85%;
  margin: 42px 0 14px;
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.12;
}

.bento-card p {
  max-width: 62ch;
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 1.75;
}

.builds-split {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 24px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto 32px;
  padding: 0 24px;
  align-items: start;
}

.process {
  padding: 28px;
}

.process h3,
.selected-builds h3 {
  margin-top: 10px;
  font-size: clamp(1.6rem, 2.8vw, 2.1rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.15;
}

.process ol {
  display: grid;
  gap: 18px;
  margin-top: 26px;
}

.process li {
  display: flex;
  gap: 14px;
}

.process li > span {
  color: var(--cyan);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  line-height: 1.8;
}

.process h4 {
  margin-bottom: 4px;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.process p {
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.65;
}

.selected-builds {
  padding: 28px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.03), transparent 40%),
    var(--card);
}

.selected-builds__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.selected-builds__head .text-link {
  margin-top: 4px;
  font-size: 0.8rem;
}

.build-list {
  margin-top: 18px;
  border-top: 1px solid var(--line);
}

.build-list li {
  border-bottom: 1px solid var(--line);
}

.build-list a {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 4px 16px;
  padding: 18px 0;
  transition: color 0.2s ease, padding 0.2s ease;
}

.build-list a:hover {
  padding-left: 6px;
}

.build-list__name {
  color: var(--text);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.build-list__desc {
  color: var(--muted);
  font-size: 0.85rem;
  line-height: 1.55;
}

.build-list a > span:last-child {
  align-self: start;
  color: var(--dim);
  font-size: 0.95rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.build-list a:hover .build-list__name {
  color: var(--cyan);
}

.build-list a:hover > span:last-child {
  color: var(--red-bright);
  transform: translate(3px, -3px);
}

.hire-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 34px;
  border-color: rgba(220, 38, 38, 0.24);
  background:
    radial-gradient(circle at 0% 50%, rgba(220, 38, 38, 0.12), transparent 42%),
    radial-gradient(circle at 100% 0%, rgba(220, 38, 38, 0.1), transparent 36%),
    linear-gradient(140deg, rgba(17, 24, 38, 0.98), rgba(8, 11, 17, 0.98));
}

.hire-cta h3 {
  margin: 8px 0 10px;
  font-size: clamp(1.7rem, 3.2vw, 2.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1.1;
}

.hire-cta p:not(.mini-label) {
  max-width: 70ch;
  color: var(--muted);
  font-size: 0.96rem;
  line-height: 1.7;
}

.hire-cta__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  flex-shrink: 0;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto 24px;
  padding: 0 24px;
}

.contact-card {
  padding: 26px;
}

.copy-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin: 16px 0 10px;
}

.copy-row > span {
  min-width: 0;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 0.9rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.copy-btn {
  flex-shrink: 0;
  padding: 9px 15px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  line-height: 1.2;
  text-transform: uppercase;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.copy-btn:hover {
  border-color: rgba(220, 38, 38, 0.65);
  background: rgba(220, 38, 38, 0.09);
  color: #ffb3b3;
  transform: translateY(-1px);
}

.copy-btn.is-copied {
  border-color: rgba(220, 38, 38, 0.8);
  background: var(--cyan);
  color: #05080d;
}

.link-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}

.link-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 158px;
  padding: 24px;
  overflow: hidden;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}

.link-card::before {
  position: absolute;
  right: -40px;
  bottom: -60px;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(220, 38, 38, 0.14), transparent 70%);
  content: "";
  opacity: 0;
  transition: opacity 0.3s ease;
}

.link-card:hover {
  transform: translateY(-4px);
  border-color: rgba(220, 38, 38, 0.36);
  box-shadow:
    0 26px 70px -50px rgba(220, 38, 38, 0.9),
    var(--shadow);
}

.link-card:hover::before {
  opacity: 1;
}

.link-card__label {
  color: var(--dim);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  line-height: 1.4;
  text-transform: uppercase;
}

.link-card__value {
  max-width: 85%;
  margin-top: auto;
  color: var(--text);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.link-card__arrow {
  position: absolute;
  top: 22px;
  right: 22px;
  color: var(--dim);
  font-size: 1rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.link-card:hover .link-card__arrow {
  color: var(--cyan);
  transform: translate(3px, -3px);
}

.contact-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  max-width: var(--max);
  margin: 24px auto 0;
  padding: 30px;
}

.contact-foot h3 {
  margin: 6px 0 8px;
  font-size: clamp(1.45rem, 2.8vw, 2rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.15;
}

.contact-foot p:not(.mini-label) {
  max-width: 75ch;
  color: var(--muted);
  font-size: 0.94rem;
  line-height: 1.7;
}

.site-footer {
  margin-top: 40px;
  border-top: 1px solid var(--line);
  background: rgba(4, 6, 10, 0.7);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 24px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 40px 24px 32px;
}

.footer-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.footer-nav a {
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.12em;
  line-height: 1.6;
  text-transform: uppercase;
  transition: color 0.2s ease;
}

.footer-nav a:hover {
  color: var(--cyan);
}

.footer-note {
  color: var(--dim);
  font-size: 0.8rem;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px 24px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 20px 24px 32px;
  border-top: 1px solid var(--line);
  color: var(--dim);
  font-size: 0.7rem;
  line-height: 1.6;
}

.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  z-index: 400;
  max-width: calc(100vw - 32px);
  padding: 12px 18px;
  border: 1px solid rgba(220, 38, 38, 0.45);
  border-radius: 999px;
  background: rgba(10, 16, 25, 0.98);
  box-shadow: 0 20px 60px -24px rgba(220, 38, 38, 0.8);
  color: var(--text);
  font-size: 0.85rem;
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 20px);
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.toast.is-visible {
  opacity: 1;
  transform: translate(-50%, 0);
}

.reveal-ready [data-reveal] {
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.7s cubic-bezier(0.2, 0.7, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.7, 0.2, 1);
  transition-delay: var(--reveal-delay, 0ms);
}

.reveal-ready [data-reveal].is-revealed {
  opacity: 1;
  transform: translateY(0);
}

[data-theme="light"] {
  --bg: #f4f6f9;
  --bg-soft: #ffffff;
  --card: #ffffff;
  --card-2: #eef2f6;
  --line: rgba(148, 163, 184, 0.18);
  --line-strong: rgba(148, 163, 184, 0.3);
  --text: #0f172a;
  --muted: #475569;
  --dim: #64748b;
  --shadow: 0 24px 70px -45px rgba(2, 6, 23, 0.12);
  color-scheme: light;
}

[data-theme="light"] body {
  background: var(--bg);
  color: var(--text);
}

[data-theme="light"] ::selection {
  background: rgba(220, 38, 38, 0.35);
  color: #ffffff;
}

[data-theme="light"] .site-header {
  background: rgba(244, 246, 249, 0.8);
}

[data-theme="light"] .site-header.is-scrolled {
  background: rgba(244, 246, 249, 0.95);
  border-bottom-color: var(--line);
}

[data-theme="light"] .bg {
  background: var(--bg);
}

[data-theme="light"] .panel {
  background: var(--card-2);
  border-color: var(--line);
  box-shadow: var(--shadow);
}

[data-theme="light"] .code-card pre {
  background: #f1f5f9;
  color: #334155;
}

[data-theme="light"] .about-copy p,
[data-theme="light"] .skill-card p,
[data-theme="light"] .bento-card p,
[data-theme="light"] .build-list__desc,
[data-theme="light"] .process p,
[data-theme="light"] .fine,
[data-theme="light"] .fact-strip__item p,
[data-theme="light"] .gaming-card__lede,
[data-theme="light"] .tinkering-strip > p:last-child,
[data-theme="light"] .contact-foot p:not(.mini-label),
[data-theme="light"] .hire-cta p:not(.mini-label),
[data-theme="light"] .hero-lede {
  color: #475569;
}

[data-theme="light"] .about-copy strong,
[data-theme="light"] .stats-list dd,
[data-theme="light"] .build-list__name,
[data-theme="light"] .link-card__value,
[data-theme="light"] .copy-row > span {
  color: var(--text);
}

[data-theme="light"] .marquee__list li {
  color: #334155;
}

[data-theme="light"] .marquee__list li span {
  color: #64748b;
}

[data-theme="light"] .scroll-cue {
  color: #64748b;
}

[data-theme="light"] .scroll-cue:hover {
  color: var(--red);
}

[data-theme="light"] .scroll-cue__line {
  background: var(--line-strong);
}

[data-theme="light"] .scroll-cue__line::after {
  background: var(--red);
}

[data-theme="light"] .hero-line,
[data-theme="light"] .hero-note,
[data-theme="light"] .footer-note,
[data-theme="light"] .footer-bottom,
[data-theme="light"] .footer-nav a,
[data-theme="light"] .link-card__arrow {
  color: #64748b;
}

[data-theme="light"] .bg-grid {
  background-image: linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
}

[data-theme="light"] .mobile-menu {
  background: rgba(244, 246, 249, 0.98);
}

[data-theme="light"] .mobile-menu nav a {
  color: var(--text);
  border-bottom-color: var(--line);
}

[data-theme="light"] .gallery-img {
  background: #e2e8f0;
}

[data-theme="light"] .toast {
  background: rgba(244, 246, 249, 0.95);
  color: var(--text);
  border-color: rgba(220, 38, 38, 0.45);
  box-shadow: 0 20px 60px -24px rgba(220, 38, 38, 0.15);
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--line-strong);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--text);
  font-size: 1.15rem;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.theme-toggle:hover {
  border-color: var(--red);
  background: rgba(220, 38, 38, 0.08);
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  max-width: var(--max);
  margin: 0 auto;
  padding: 0 24px;
}

.gallery-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius);
  background: var(--card);
  border: 1px solid var(--line);
  cursor: pointer;
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  height: 280px;
}

.gallery-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gallery-card:hover {
  transform: translateY(-4px);
  border-color: rgba(220, 38, 38, 0.36);
  box-shadow:
    0 26px 70px -50px rgba(220, 38, 38, 0.8),
    var(--shadow);
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 600;
  display: none;
  align-items: center;
  justify-content: center;
  background: rgba(7, 9, 14, 0.92);
  backdrop-filter: blur(8px);
  padding: 24px;
}

.lightbox.is-open {
  display: flex;
}

.lightbox__close {
  position: absolute;
  top: 24px;
  right: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(7, 9, 14, 0.8);
  color: #fff;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  z-index: 10;
  transition: background 0.2s ease, color 0.2s ease;
}

.lightbox__close:hover {
  background: var(--red);
}

.lightbox__img {
  max-width: 90vw;
  max-height: 80vh;
  object-fit: contain;
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow);
}

@media (max-width: 640px) {
  .gallery-grid {
    grid-template-columns: 1fr;
    padding: 0 18px;
  }

  .gallery-card {
    height: 240px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.001ms !important;
  }

  .reveal-ready [data-reveal] {
    opacity: 1;
    transform: none;
  }

  .marquee {
    overflow: visible;
  }

  .marquee__track {
    width: 100%;
    flex-wrap: wrap;
    animation: none;
  }

  .marquee__list {
    width: 100%;
    padding-right: 0;
  }

  .float-chip,
  .status-dot::after,
  .scroll-cue__line::after {
    animation: none;
  }
}

@media (max-width: 1080px) {
  .hero-inner {
    grid-template-columns: minmax(0, 1fr) minmax(290px, 0.8fr);
    gap: 36px;
  }

  .hero-visual {
    min-height: 390px;
  }

  .k-badge {
    width: min(340px, 90%);
  }

  .float-chip--3 {
    left: -2%;
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bento-card--wide {
    grid-column: span 2;
  }

  .link-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .desktop-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .mobile-menu {
    display: flex;
  }

  .hero {
    min-height: auto;
    padding: 64px 0 110px;
  }

  .hero-inner {
    grid-template-columns: 1fr;
    gap: 48px;
  }

  .hero-copy {
    max-width: 720px;
  }

  .hero-visual {
    min-height: 380px;
    width: 100%;
  }

  .k-badge {
    width: min(340px, 72vw);
  }

  .hero-title {
    font-size: clamp(3rem, 11vw, 5.2rem);
  }

  .section {
    padding: 88px 0;
  }

  .section-head {
    margin-bottom: 40px;
  }

  .about-grid,
  .gaming-grid,
  .builds-split,
  .tinkering-strip {
    grid-template-columns: 1fr;
  }

  .about-grid,
  .gaming-grid,
  .builds-split,
  .tinkering-strip,
  .skills-grid,
  .bento,
  .link-grid,
  .contact-grid,
  .hero-inner {
    max-width: calc(var(--max) - 48px);
    margin-left: auto;
    margin-right: auto;
  }

  .gaming-card,
  .calculator {
    height: 100%;
  }

  .fact-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .bento-card--wide {
    grid-column: span 2;
  }

  .link-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .contact-foot,
  .hire-cta {
    align-items: flex-start;
    flex-direction: column;
  }

  .hire-cta__actions {
    width: 100%;
  }

  .hire-cta__actions .btn {
    flex: 1 1 auto;
  }
}

@media (max-width: 640px) {
  .header-inner {
    padding: 14px 18px;
  }

  .brand-text {
    font-size: 0.92rem;
  }

  .brand-mark {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }

  .header-cta {
    display: none;
  }

  .hero {
    padding: 52px 0 100px;
  }

  .hero-inner {
    padding: 0 18px;
    gap: 40px;
  }

  .eyebrow {
    margin-bottom: 22px;
    font-size: 0.62rem;
    letter-spacing: 0.1em;
  }

  .hero-title {
    font-size: clamp(2.7rem, 14vw, 4rem);
  }

  .hero-line {
    margin-top: 20px;
    font-size: clamp(1.3rem, 6vw, 1.8rem);
  }

  .hero-lede {
    margin-top: 22px;
    font-size: 1rem;
  }

  .hero-stats {
    grid-template-columns: 1fr;
    gap: 8px;
    margin-top: 26px;
  }

  .hero-stat {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 14px;
  }

  .hero-stat-label {
    margin-bottom: 0;
  }

  .hero-stat-value {
    text-align: right;
  }

  .hero-cta {
    margin-top: 26px;
  }

  .hero-cta .btn {
    flex: 1 1 auto;
  }

  .hero-note {
    font-size: 0.74rem;
  }

  .hero-visual {
    min-height: 340px;
  }

  .k-badge {
    width: min(290px, 78vw);
    border-radius: 26px;
  }

  .k-badge__letter {
    font-size: clamp(8rem, 42vw, 11rem);
  }

  .k-badge__tag {
    bottom: 18px;
    left: 18px;
  }

  .k-badge__sub {
    right: 18px;
    bottom: 20px;
    font-size: 0.54rem;
  }

  .float-chip {
    padding: 8px 11px;
    font-size: 0.56rem;
  }

  .float-chip--1 {
    top: 4%;
    left: -2%;
  }

  .float-chip--2 {
    right: -2%;
    bottom: 10%;
  }

  .float-chip--3 {
    top: auto;
    right: -2%;
    bottom: 28%;
    left: auto;
  }

  .scroll-cue {
    display: none;
  }

  .section {
    padding: 72px 0;
  }

  .section-head {
    margin-bottom: 34px;
    padding: 0 18px;
  }

  .section-title {
    margin: 14px 0 18px;
    font-size: clamp(2rem, 10vw, 3rem);
  }

  .section-lede {
    font-size: 0.98rem;
  }

  .about-grid,
  .gaming-grid,
  .builds-split,
  .tinkering-strip,
  .skills-grid,
  .bento,
  .link-grid,
  .contact-grid,
  .hero-inner {
    padding: 0 18px;
    max-width: none;
  }

  .about-copy p {
    font-size: 0.98rem;
  }

  .fact-list {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .code-card pre {
    font-size: 0.68rem;
  }

  .fact-strip {
    grid-template-columns: 1fr;
    gap: 22px;
    margin-top: 28px;
  }

  .gaming-card,
  .calculator {
    padding: 24px;
  }

  .gaming-card h3 {
    margin-top: 24px;
  }

  .stats-list > div {
    gap: 16px;
  }

  .stats-list dd {
    font-size: 0.88rem;
  }

  .tinkering-strip {
    padding: 24px;
  }

  .marquee {
    margin-bottom: 34px;
  }

  .marquee__list {
    gap: 24px;
    padding-right: 24px;
  }

  .marquee__list li {
    font-size: 0.94rem;
  }

  .skill-card {
    min-height: 200px;
    padding: 22px;
  }

  .skill-card h3 {
    margin-top: 24px;
  }

  .bento {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .bento-card,
  .bento-card--wide {
    grid-column: span 1;
  }

  .bento-card h3 {
    max-width: 90%;
    margin-top: 38px;
  }

  .process,
  .selected-builds,
  .contact-card,
  .contact-foot {
    padding: 24px;
  }

  .build-list a {
    padding: 16px 0;
  }

  .build-list a:hover {
    padding-left: 0;
  }

  .hire-cta {
    padding: 26px;
  }

  .hire-cta__actions {
    flex-direction: column;
  }

  .hire-cta__actions .btn {
    width: 100%;
  }

  .link-grid {
    grid-template-columns: 1fr;
  }

  .link-card {
    min-height: 142px;
    padding: 22px;
  }

  .contact-foot {
    padding: 24px;
  }

  .contact-foot .btn {
    width: 100%;
  }

  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
    padding: 34px 18px 26px;
  }

  .footer-nav {
    gap: 6px 16px;
  }

  .footer-bottom {
    padding: 20px 18px 28px;
  }

  .toast {
    bottom: 16px;
    font-size: 0.78rem;
  }
}

@media (max-width: 400px) {
  .brand-text small {
    display: none;
  }

  .hero-cta .btn {
    width: 100%;
  }

  .k-badge__sub {
    display: none;
  }
}
