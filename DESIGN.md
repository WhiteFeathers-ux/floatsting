---
name: Float & Sting
description: Three fast screens for a lifting and swimming week, staged like an anime title card. Night plum ground, bone type, one element color per fighter.
colors:
  ink: "#efe9dc"
  muted: "#a69fb8"
  paper: "#0c0a12"
  surface: "#15111f"
  sheet: "#1a1528"
  line: "#2b2440"
  soft: "#1f1a2e"
  box-border: "#4a4266"
  on-accent: "#0c0a12"
  night: "#08060d"
  gale: "#5ef2a0"
  fang: "#ff3b6b"
  ember: "#ff7a3d"
  volt: "#ffe14a"
  granite: "#b48cff"
  tide: "#22d3ee"
  still: "#bcd6ff"
typography:
  family: "Hanken Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  display-family: "Dela Gothic One, Arial Black, Impact, sans-serif"
  display: { fontSize: "27px", fontWeight: 400, lineHeight: 1.1 }
  headline: { fontSize: "21px", fontWeight: 400, lineHeight: 1.2 }
  body: { fontSize: "16px", fontWeight: 400, lineHeight: 1.5 }
  exercise: { fontSize: "15px", fontWeight: 600, lineHeight: 1.3 }
  label: { fontSize: "13px", fontWeight: 600 }
  clock: { fontSize: "60px", fontWeight: 500, fontVariantNumeric: "tabular-nums" }
rounded:
  check: "8px"
  control: "12px"
  list: "14px"
  hero: "16px"
  sheet: "20px"
spacing:
  gutter: "20px"
  column-gap: "14px"
  row-min: "58px"
  target-min: "44px"
---

# Design System: Float & Sting

## Overview

**Creative North Star: "A title card you can train from."**

The look is an anime title sequence: night plum, bone lettering, illustrated fighters and one vivid element color. The use is unchanged: the app opens on today's workout, Week, Guide and Timer sit behind four tabs, long text opens in a sheet, and on every phone from iPhone SE up no screen scrolls.

## The cast

One fighter per kind of day. The fighter sets the element color (`--el`) for whatever day is on screen.

| Day | Fighter | Kanji | Color |
|---|---|---|---|
| Upper | Gale (Black's likeness) | 風 | gale |
| Lower A | Fang | 牙 | fang |
| Push | Ember | 炎 | ember |
| Pull | Volt | 雷 | volt |
| Lower B | Granite | 岩 | granite |
| Rest | Still | 静 | still |
| Pool | Tide | 水 | tide |

Art lives at `art/<fighter>-poses.webp` (1122 by 1402, transparent), with four poses rendered through SVG viewBoxes: Today, Week, Guide and Timer. Still Sunday and Tide Swim B have separate 1536 by 1024 pairs for Today and Week. Select by original session identity so artwork follows a moved session. Per-pose face coordinates live in the app.js art helper. Keep each face centered when replacing an illustration.

**The Art Rule.** Nothing tints the art. No color wash, glow or dark veil goes over a character; only the soft edge toward the text column. Art never sits under text or a control. It gets its own box: the right side of the day hero, a round avatar, the top of the rest card, the top band of the pool sheet, or the desktop stage.

## Colors

Night plum base, slightly raised plum surfaces, hairline plum rules, bone text. The element color means state and identity together: today, done, active, live, and whose day it is. Tide cyan always marks the pool, Still blue always marks rest, wherever they appear. The storage warning keeps its own amber.

## Typography

Dela Gothic One for the session name, sheet titles, large kanji and the brand. Kanji under 24px use the system Japanese face (`--kanji`), because the display face closes up at small sizes. Hanken Grotesk for everything that is read during training. Tabular numerals wherever digits change or align.

## Layout

One document, three views, one visible at a time, swapped in place so the timer and checks survive. A phone shows list or detail. From 900px the tabs move to a left rail and list and detail sit side by side. From 1240px a third column, the stage, shows the day's fighter full height and the hero band drops its art.

**The No Scroll Rule.** A new element must earn its height. If a screen would scroll at 375 by 667, move detail into the sheet or tighten. Measure it, do not estimate.

**Two and two.** The week must make two rest days and two swims obvious: the tally chips above the week list, the Rest tag and Still blue on rest rows, and Tide's avatar on both swim days. This holds after sessions are moved: five lifts, two swims, two rest days.

## Components

- **Day hero.** Session name, muscle groups, then the date on the left; the fighter, kanji and name tag on the right behind a fade. No leading stripe.
- **Exercise row.** Whole row is the button. The box shows the order number until checked, then an element fill and check; the name goes muted with a line through.
- **Progress line.** Thin bar, `2 of 6` or `Complete`, and Reset only once something is checked.
- **Pool row.** Tide's avatar, the swim name in cyan, a cyan edged pill. Opens the sheet, which carries a Tide band on top.
- **Link row.** Icon, label, optional one line summary, chevron. Opens the sheet.
- **Sheet.** Title with a slash under it, context line, text, full width bone Done. Dialog semantics, focus goes to Done and returns to the row.
- **Week row.** Tinted by its fighter. Date badge (element fill when today), fighter avatar, session, swim label, Tide mini avatar on swim days, then a stamped Done seal, a count, or the Rest tag.
- **Rest card.** Still's illustration above the note, then the next session with that fighter's avatar.
- **Cast strip.** Seven avatars with name and day on the Guide list.
- **Guide scrolls.** Topic rows numbered with kanji numerals in a small seal; the open topic's seal fills.
- **Timer.** A training ground: the day's fighter strip with a kanji seal, a ticked ring with the phase inside it, one pip per round, speed lines behind. The clock stays in the body face so the digits do not jitter.
- **Blade controls.** Timer buttons, presets, sheet Done, `.fs-cta` and `.fs-ghost` sit on a skewed backing; the tap area and focus ring stay rectangular.
- **Options and tags.** Move session sits beside Session notes. A sheet offers Train today and six weekday swap rows. Swim completion is a separate check in its session sheet. Per-week swaps retain the original session identity and all checks.
- **Tab bar.** Four icon and label tabs. While the timer is active the Timer label is the countdown.

## Motion and focus

Character art has slow breathing or water-drift motion with a soft elemental pulse, independent of all text and controls. Guide offers Pause art, stored separately from workout progress. Hidden documents pause; reduced-motion disables decorative loops. Three finite feedback moments also remain. Opening: one slash, the day's kanji, the name, gone in 1.5 seconds. Check: the fighter's own strike crosses the row (wind arc, triple claw, flame edge, lightning, fractured strike) with two streaks, sparks and a pop on the box; the text never moves. Finish: a double slash, the kanji and Session complete over the hero for under two seconds when the last lift is checked. Effects fire for pointer taps only. Textures such as speed lines are static. State fills run 120 to 180ms, the ring 1s linear. Reduced motion turns all of it off and skips the opening. Focus-visible is a 3px element color outline, offset 2px.

## Do

- Keep one job per screen and send detail to the sheet.
- Keep text labels beside every state color.
- Keep every target at 44px or more.
- Re-measure fit after any change to content length, row sizes or art boxes.

## Don't

- Don't let art overlap text or controls.
- Keep character motion subtle, pausable, and separate from workout controls.
- Don't use generic vector characters or placeholder art.
- Don't show invented statistics, streaks or history.
- Don't use dashes in interface copy.
- Don't bring back the single long page, accordion day panels, the glove, the FS monogram, or red and gold.

## Cast across Week, Guide and Timer (2026-10-13)

- `.fs-band` is the hero band used outside the day view: `.fs-weekhero`, `.fs-guidehero`, `.fs-topichero`, `.fs-timerhero`. It reuses `.fs-hero-text` and `.fs-hero-art` but is not `.fs-hero`, so the day hero stays unique.
- Band art is framed by the measured face center of each pose (`--fx`, `--fy` set inline by `art()`), not by the per-fighter hero crops. Band height comes from `--bh`.
- Week rows carry `.fs-wart`, the day's fighter behind the right side of the row. Avatars stay.
- Guide: the cast row is a selector (`data-act="cast"`, `S.cast`, not saved). Each guide page borrows a fighter through `TOPIC_CAST`.
- Phone widths (container under 900px): `.fs-hero` and `.fs-band` become a full-bleed stage with `flex:1`, so the fighter takes all spare height; art is sized in the stage's own container units and framed by the pose face center. Back links float over the stage. Desktop keeps the card bands and side stage.
- The fighter steps in once (`fs-art-in`) when the tab or featured fighter changes; `.is-enter` is only set on those renders, so check taps and timer ticks do not replay it.

## Phone layout of record: side by side (2026-10-13, Black's pick)

- Rule: text never sits on the art. On phone widths the fighter stands full height on the right (`.fs-backdrop`, painted by `paintBackdrop()`), and all content is a solid column on the left (58%, 61% on short phones).
- The hero and band keep their markup but show text only on phones; their art is hidden there and still used on desktop.
- Exercise rows are a two line grid: name, then sets and rest. Week row art, the rest tag and the swim banner art are hidden on phones.
- Swim days add `.fs-partner` (Tide medallion, bottom right, same action as the swim row, out of the tab order).
- The name tag button at the top right opens the cast gallery sheet.
- Rejected on the way here: small card bands ("barely see the characters"), art behind translucent lists ("harder to see"), faint backdrop behind solid lists ("bland").

## 2026-10-14: scene rotation and Flash
- Today tab on phones: the day's fighter cycles their five scene illustrations (art/scenes/<key>-<n>.webp) every 5 seconds with a crossfade, in the same right-side slot as the standing figure. Swim days alternate the lift fighter with Tide. Holds still while art is paused, the page is hidden, or reduced motion is on. Scenes load one at a time and are runtime-cached, not precached.
- Flash (Jiraiya + Minato, kanji 閃, #5b8cff) owns Thursday rest; Still keeps Sunday. Keyed to the session's original day (origin 3), so it follows a moved session. Guide cast is eight.

## Coach stage

Three tabs: Food, Ideas, Profile. Food leads with the numbers left today and the one dish that fits them best, then one-tap repeats, today's meals and seven days of protein as bars. Ideas rolls the recipe dishes past. A meal without a photo gets a plain plate, never a borrowed picture. Profile is drag rulers and allergy tags that save on release; a tag hides only the dishes that contain it. There is no chat and nothing is sent anywhere.

Dish photos are generated, square, shot straight down, cropped to the rim and masked to a circle: `art/plates/*.webp`, 840px. The look is clean: plain ivory dishes, even golden cooking, true colors. No char spots, herb flecks, seeds, oil spatter or speckled glaze (Black read those as blemishes), and never so smooth that food looks plastic or underdone. New art goes under a new path, because phones keep artwork forever. A new recipe needs its own photo and an entry in `sw.js`.

## Cooking

Every recipe opens into one step at a time: a photo of what the pan should look like, one instruction at 18px, and a timer that runs as a ring around the photo. Steps roll on the same wheel but do not loop. A timer keeps running while other steps are read, chimes at zero, and the screen stays awake where the browser allows it. Raw meat, fish and eggs always carry their safe finish. Step photos: `art/plates/steps/<dish>-<step>.webp`, 720px, cached when first seen.

## Sets and rest

The exercise in play carries one plate per set. A tap loads it and starts the rest from the plan, using the shorter end of a range. The last plate checks the exercise off. Tapping a loaded plate takes it back. Under it, a ruler sets the weight in 5 lb notches; the last different day stays beside it as the number to beat. Bodyweight work has no ruler.

On the week list, holding a day lifts it and dropping it on another swaps the two. Move session does the same without dragging. Pause art lives under the list.

Swiping sideways changes the day, or the week on the list. Tapping the art moves to the next scene.

## 3D body

`body.js` (built from `floatsting-tools/body/src`, bundle with `build/bundle-body.sh`) performs every exercise in the plan and lights the muscles it works. It opens from the exercise in play, from Muscle map on Week and from the Back routine. It loads on first use and works offline. 3D has to teach something: no decorative objects. The body is plum and bone, the working muscles take the day's color, equipment is dark steel with a thin ring of that color.

Drag or flick turns, pinch comes closer, a tap on a muscle names it and isolates its group. It plays while open, stops when closed or hidden, and starts still with reduced motion or Pause art. The weekly map counts only sets where a muscle works hard, and a group of 10 second holds counts as one set.

A new exercise needs an entry in `moves.js` under its exact name, a still from `build/thumbs.py` and that still in `sw.js`. The credits line under the controls is a license term of the model and must stay.
