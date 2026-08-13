# Automation Work Samples

Static SvelteKit site. No database, no server routes, nothing dynamic.
Every page prerenders to flat HTML.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173

## Deploy

Push to GitHub, import on Vercel, accept the defaults. Static build,
nothing to configure, no environment variables.

## Structure

```
src/
  routes/
    +layout.svelte        shared shell
    +layout.js            prerender flag
    +page.svelte          homepage: hero + five project bands
    work/[slug]/
      +page.js            loads one project, tells the prerenderer
                          which slugs exist
      +page.svelte        the full build write up
  lib/
    data/projects.js      ALL CONTENT
    components/
      HeroArt.svelte      the drawn hero scene, inline SVG
      ProjectBand.svelte  one project as a full height band
      Pipeline.svelte     the numbered step rail
      BuildNote.svelte    build decisions and honest constraints
      Screenshots.svelte  the canvas images on detail pages
      SiteHeader/Footer
static/screenshots/       the six Make canvases
```

## Where the content lives

`src/lib/data/projects.js` is the only file you edit to change content.
Nothing is hardcoded in the components.

- `status` is the field a visitor reads first. The green LIVE badge is
  computed, not typed: the band checks whether the status contains the
  words "live in production". Only the voiceover project matches. If
  you reword that status the green goes with it, which is the point.
- `result` is empty on four of five. The whole Result section stays
  hidden until you fill it, rather than printing a heading over nothing.
- `screenshots[0]` is what the homepage band uses as its background.
  The rest show on the detail page.
- `scenarios[]` renders one button per scenario. Cold storage has two.

## Colours

Every colour is a token in `src/app.css`. The token names are shared by
every component, so changing a value there changes it everywhere.

The page runs black, then light, then black. The hero and footer are
dark; the five project bands are light because the Make canvases behind
them are light. Everything on a band uses the `--color-band-*` tokens.

Colour has fixed jobs: cyan is the machine (pipeline wire, nodes,
scenario links), amber marks honest constraints, green means live.

The per band accent tints live in `ProjectBand.svelte` keyed by slug,
not in `projects.js`. Tint is design, not content.

## The screenshots

Cropped to drop the Make sidebar and the Run once toolbar, then palette
quantised to 256 colours. They are flat colour UI shots so this is
visually identical at roughly half the weight, which matters because
all six load on the homepage at once.

Replacing one: keep the filename, crop it the same way, drop it in.

Note the prerenderer treats a missing image as a broken link and fails
the build. That is deliberate. A filename typo cannot reach production
silently, it stops the deploy instead.

## Gotchas

Apostrophes in `projects.js` must be escaped (`client\'s`) or the
string ends early and the build dies with a confusing syntax error.

Duplicate keys in a pipeline step object will silently delete content.
JavaScript keeps the last value, so two `label:` keys in one object
means the first step vanishes with no error. If a step disappears from
a page, look for that first.
