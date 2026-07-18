# THEME.md — Eshaana Visual Design Token Reference

> **Canonical source of truth** for all colours, typography, glassmorphism specs,
> spacing, and interactive states used across the Eshaana platform.
> Every component MUST reference these tokens — no ad-hoc hex values.

---

## 1. Colour Palette

| Token              | Hex / Value                     | Usage                                        |
| ------------------ | ------------------------------- | -------------------------------------------- |
| `--background`     | `#0A1128`                       | Page background / canvas base                |
| `--foreground`     | `#F8FAFC`                       | Primary text                                 |
| `--blue-deep`      | `#0A1128`                       | Deep navy — panels, menu, fills              |
| `--blue-mid`       | `#132247`                       | Secondary navy — hover backgrounds           |
| `--blue-sky`       | `#1A2C5B`                       | Tertiary blue — subtle fills                 |
| `--gold-accent`    | `#D4AF37`                       | Champagne gold — accents, active states, borders |
| `--white`          | `#FFFFFF`                       | Text, icon fills                             |
| `--glass-bg`       | `rgba(10, 17, 40, 0.85)`       | Glassmorphism panel fill (dark)              |
| `--glass-border`   | `rgba(212, 175, 55, 0.25)`     | Glassmorphism panel border (gold tint)       |
| `--glass-blur`     | `24px`                          | Default backdrop blur radius                 |

---

## 2. Typography

| Role            | Font Family         | Weight   | Tracking            | Case      |
| --------------- | ------------------- | -------- | -------------------- | --------- |
| UI / Body       | Plus Jakarta Sans   | 300–600  | Normal               | Sentence  |
| Editorial Serif | Cormorant Garamond  | 300–600  | `letter-spacing: -0.02em` | Sentence  |
| Labels / Caps   | Plus Jakarta Sans   | 600–700  | `tracking-[0.15em]`  | UPPERCASE |

### CSS Variables

```css
--font-sans:  var(--font-sans-luxury), system-ui, sans-serif;
--font-serif: var(--font-serif-luxury), Georgia, serif;
```

---

## 3. Glassmorphism Specification (3-Layer System)

### Glass Menu (Layer 1 — Left Navigation Rail)
```css
background:      rgba(10, 17, 40, 0.90)
backdrop-filter:  blur(48px)
border-right:     1px solid rgba(212, 175, 55, 0.20)
```
**Tailwind:** `bg-[#0A1128]/90 backdrop-blur-3xl border-r border-[#D4AF37]/20`

### Glass Panel (Layer 2 — Dynamic Module Panels)
```css
background:      rgba(10, 17, 40, 0.80)
backdrop-filter:  blur(32px)
border:           1px solid rgba(212, 175, 55, 0.30)
box-shadow:       0 25px 50px rgba(0, 0, 0, 0.60)
```
**Tailwind:** `bg-[#0A1128]/80 backdrop-blur-2xl border border-[#D4AF37]/30 shadow-2xl`

### Glass Dock (Bottom Center Controls)
```css
background:      rgba(10, 17, 40, 0.70)
backdrop-filter:  blur(24px)
border:           1px solid rgba(212, 175, 55, 0.40)
```
**Tailwind:** `bg-[#0A1128]/70 backdrop-blur-xl border border-[#D4AF37]/40`

### CSS Utility Classes (globals.css)
```css
.glass-menu   { /* Layer 1 preset */ }
.glass-panel  { /* Layer 2 preset */ }
.glass-dock   { /* Bottom dock preset */ }
```

> ⚠️ **NEVER use solid background colours for UI panels.** All panels must use
> glassmorphism with backdrop-blur. No `bg-white`, `bg-gray-*`, or opaque fills.

---

## 4. Interactive States

| State   | Visual Treatment                                                         |
| ------- | ------------------------------------------------------------------------ |
| Default | White/muted text on transparent/glass background                         |
| Hover   | Background shifts to `bg-white/5` or `bg-[#132247]`, text brightens     |
| Active  | Gold accent (`text-[#D4AF37]`), left gold bar indicator, gold glow       |
| Focus   | Gold border glow `border-[#D4AF37]/40`                                   |
| Disabled| 40% opacity, no pointer events                                          |

---

## 5. Asset Path Reference

| Directory               | Contents                        | Example Path                            |
| ----------------------- | ------------------------------- | --------------------------------------- |
| `/render/`              | Day/night exterior renders      | `/render/morning_render.png`            |
| `/building/t1/`         | Tower 1 floor plans & highlights | `/building/t1/T1_2_floor.png`          |
| `/building/t2/`         | Tower 2 floor plans & highlights | `/building/t2/T2_4_floor.png`          |
| `/building/t3/`         | Tower 3 floor plans & highlights | `/building/t3/T3_1_floor.png`          |
| `/panorama/apartment/`  | Interior 360° views             | `/panorama/apartment/Living_Room.png`   |
| `/panorama/ground/`     | Ground-level amenity 360°       | `/panorama/ground/Entrygate.png`        |
| `/panorama/podium/`     | Podium amenity 360°             | `/panorama/podium/swimming_pool.png`    |
| `/panorama/terrace/`    | Terrace 360°                    | `/panorama/terrace/Elderpark.png`       |
| `/type of layout/`      | 3D dollhouse cutaways           | `/type of layout/TypeA.png`             |
| `/videos/`              | Amenity MP4 showcases           | `/videos/Indoor_Gym.mp4`               |
| `/main/`                | Cinematic build videos          | `/main/ground_to_podium.mp4`           |
| `/ExGallery/`           | Exterior gallery renders        | `/ExGallery/ExGallery_1.png`           |
| `/Interior/`            | Interior gallery renders        | `/Interior/Interior_1.png`             |
| `/sachiva-logo.png`     | Global brand logo               | `/sachiva-logo.png`                     |
