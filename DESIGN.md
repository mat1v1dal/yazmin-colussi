# Design: Credencial de backstage

The site is Yazmin Colussi's ALL ACCESS pass. The page is built from backstage objects: a laminated pass, a woven lanyard, Tyvek wristbands, punch holes, barcodes and stamps.

## Color
| Token | Value | Role |
|---|---|---|
| `--negro` | #0e0e11 | Backstage ground |
| `--negro-2` | #17171c | Process section |
| `--pvc` / `--pvc-2` | #f4f1ea / #e4dfd3 | Laminated card faces |
| `--tinta` | #121216 | Text on light and colored fields |
| `--naranja` | #ff5a1f | Lanyard, primary action, Sociales zone |
| `--azul` | #2a5ff0 | Conciertos zone, filled slot (light text passes AA) |
| `--azul-claro` | #5b8cff | Blue text on dark |
| `--lima` | #c6ff3d | Shows zone, contact field, focus ring, selection |
| Album | #dfe3ea / #e8ebf0 / #667085 | Gallery paper, empty slots, ghost line art |

Strategy: full palette. Each zone color fills whole regions (wristbands, contact). It is never a scattered accent.

## Type
- Archivo variable, self-hosted (`wght` 100–900, `wdth` 62–125).
- Display: weights 800–900, uppercase, condensed `font-stretch` 62–70%.
- Wristband and pass labels: expanded at 125%.
- Body: 100% width, line-height 1.55.
- Serials use tabular figures.

## Components
- **Pass**: PVC card with a slot hole, orange header band, monogram block, zone chips and a barcode that works as the WhatsApp link. It has a soft-light gloss that follows the swing.
- **Wristband**: full-bleed zone field with Tyvek noise texture, perforation rows and a dashed closing tab carrying a serial number. Each band is rotated ±2°.
- **Pass back**: checklist with SVG ticks, a terms block and a rotated stamp.
- **Punch strip**: five holes that get punched as the process scroll advances.
- **Album slot**: dashed slot with a number and ghost line art that draws itself in. The last slot is the CTA.
- **Woven ribbon**: an orange band with repeated text, used for the values.

## Motion
- GSAP 3.15 + ScrollTrigger from CDN.
- The pass swings as a damped pendulum, driven by the pointer and by scroll velocity.
- Wristbands snap in with a clip-path reveal.
- The pass back turns in 3D. The process scroll is pinned horizontally and scrubbed.
- Easing is expo.out.
- `prefers-reduced-motion` turns off the swing, the pin and the marquee. Content stays visible without JS.
