# TUMBLE — Full Build Prompt

*Included with your TUMBLE download. This is the complete prompt we used,
with every step and every fix we hit along the way. You already have the
finished code next to it; use this to build a variant with Claude Code,
or to see how each part was made.*

## Before you start

- Node.js ≥ 20.9.
- You need cut-out pictures, all from the same view (front, slightly
  above), on transparent backgrounds:
  - a scoop of beans, and four or five single beans;
  - a grinder with a visible outlet;
  - a small mound of ground coffee;
  - a portafilter, twice: empty and full, the same picture otherwise;
  - an espresso machine, four times: cup waiting, pouring, cup full,
    and no cup, the same picture otherwise;
  - the finished cup on its saucer, then that same picture split in
    two: the cup alone and the saucer alone;
  - a blank coffee bag.
  Generate each on a flat mid-grey background, then cut it out. Make
  the "same picture otherwise" ones by editing the first with it as
  the reference, so nothing moves.
- Fonts are Google Fonts: Fraunces, DM Sans and DM Mono.
- Animation is GSAP with ScrollTrigger.

## The prompt

> Build me a scroll story for a fictional coffee roaster called
> TUMBLE: one handful of beans followed all the way to the cup.
>
> **Stack:** Next.js App Router + TypeScript + Tailwind v4, GSAP and
> ScrollTrigger. All content in one `config.ts`: brand, nav, hero,
> four "beats" (a huge word, a step number, a title, a paragraph and
> three key/value figures each), five room colours, the shop and the
> footer.
>
> **Structure:** a section 620svh tall with one `position: sticky`
> stage, 100svh, inside it. Inside the stage is a "world": one tall
> strip holding everything in order, top to bottom, one screen apart:
> the scoop, the grinder, the portafilter, the machine, the saucer.
> The hero text, a huge word behind each picture, and each picture's
> caption are on the strip too.
>
> **The one rule of motion:** scrolling moves a camera down the strip
> (one `y` transform on the world). Nothing slides in from the sides
> or fades in place. Everything enters at the bottom and leaves at
> the top together. The camera eases between stops and drifts slowly
> at each one. The only things that move on their own are the things
> that fall.
>
> **Units:** place and size the pictures in "stage units", a
> hundredth of the screen's shorter side, so the scene keeps its
> shape on a phone. Space the stops by screen height.
>
> **What falls:**
> - The scoop tips, and ten beans fall from it into the grinder's
>   hopper, each starting a little later, spinning, drifting sideways
>   and back, accelerating like gravity. They are drawn behind the
>   grinder, so they vanish into it.
> - About 120 tiny grains of ground coffee pour from the grinder's
>   outlet in a thin stream and land in the portafilter's basket,
>   spreading only as they arrive. While they pour, the portafilter
>   fades from its empty picture to its full one.
> - The portafilter then travels down, swings out to the side, and
>   slides in under the machine's group head from the right, fading
>   out as it reaches the machine's own.
> - At the machine the camera rests while the picture fades from cup
>   waiting, to pouring, to full.
> - Then the cup leaves: a separate picture of the cup appears
>   exactly over the cup in the machine picture, the machine picture
>   swaps to the one with no cup, and the cup lifts, travels down in
>   a slow arc growing to full size, and settles on the saucer.
>
> **Look:** each stop has its own flat room colour (espresso,
> terracotta, deep green, blue-black, gold) that changes while the
> camera travels, lit from above the middle, with film grain. Behind
> each picture stands one huge italic serif word, solid, a shade
> lighter than the room. Standing pictures cast a soft shadow on the
> floor. Text sits on a fixed grid: step, large serif title and
> paragraph in a column on the left; three ruled key/value figures in
> a column on the right; a small 01–04 rail bottom right. Content
> fades out before it passes under the header.
>
> **Phone:** the caption goes under its picture, centred; the figures
> and the rail are hidden; the camera stops a little low so the
> picture sits above its caption.
>
> **After the story:** a paper-coloured section with the blank bag
> (the chosen roast's name is printed on it in HTML), three roasts
> and four grinds to choose, and a subscribe button that only shows a
> message. Then a dark footer: a sign-off line and newsletter field
> on the left, address and hours, three link columns, and a thin bar
> with the brand and legal links.
>
> **Accessibility:** the pictures are decorative (`aria-hidden`), the
> captions are real headings and paragraphs, the choices are radio
> groups, and `prefers-reduced-motion` removes the scrub smoothing.

## Gotchas we hit (the paid version has these fixed)

- Do not centre a GSAP-animated element with the CSS `translate`
  property. GSAP folds it into its own transform and every picture
  ends up half a height too low. Use `xPercent: -50, yPercent: -50`.
- Separate tweens per picture (one slides up, one comes from the
  right, one fades) never feel in sync. Put everything on one strip
  and move a single camera; animate only what falls.
- Off-stage positions in stage units are not far enough on a tall
  phone. Anything that must be out of sight has to be measured in
  screen heights.
- The pour only looks right if it starts at the outlet and ends in
  the basket. Measure both in the pictures (the dark opening of the
  outlet, the middle of the grounds) and place the portafilter from
  those numbers, not by eye.
- A few large clumps read as cones falling. A stream needs many very
  small grains with almost no sideways spread until they land.
- Pictures that the page fades between must share one outline and
  one crop. Cut the first out, then give the others its alpha and
  its crop rectangle.
- The cup and saucer must share the frame of the picture they were
  split from, or the cup will not sit on the saucer when it lands.
- The cup in the machine picture and the separate cup were generated
  apart and differ slightly in angle. Start the lift in the same
  moment as the swap, so the change is covered by movement.
- `overflow-x: hidden` on the body breaks `position: sticky`. Use
  `overflow-x: clip` on both html and body.
- Text that scrolls under a transparent header collides with the
  logo. Mask the strip with a gradient so it fades out first.
- Turbopack's dev server can keep serving an old stylesheet after a
  file is rewritten. If a CSS change seems ignored, delete `.next`
  and restart before debugging anything else.
