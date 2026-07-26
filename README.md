# personal-website

Personal resume site for Vignesh Winner. Static HTML/CSS with a small dev server. No framework, no build step.

## Run it

```bash
bun install     # only needed for TypeScript types
bun start       # → http://localhost:4000
```

Override the port with `PORT=5000 bun start`.

You can also just open `site/index.html` in a browser — it works over `file://` too.

## Layout

```
site/index.html   markup + content data + render code
site/styles.css   theme, responsive rules, print styles
images/profile/   profile photo
images/certifications/   certification badges (see below)
resume/           source resume (PDF + extracted markdown)
serve.ts          dev server, serves repo root so site/ can reach ../images/
```

## Updating content

Everything on the page renders from plain arrays in the `CONTENT` block near the bottom of `site/index.html`. Add an object to the right array, save, refresh. Nothing below the `RENDER` divider needs to change.

| Array | Controls |
|---|---|
| `CONTACT` | Contact links in the header |
| `KPIS` | Metric tiles under the hero (`tone`: `green`, `amber`, `blue`) |
| `TICKER` | Scrolling strip at the top |
| `COURSEWORK` | Coursework tags in Education |
| `EXPERIENCE` | Job cards (`current: true` highlights the date pill) |
| `PROJECTS` | Project cards |
| `CERTIFICATIONS` | Certification badge grid |
| `SKILLS` | Skill groups |
| `AWARDS` / `INTERESTS` | Awards list and interest tags |

Adding a job looks like this:

```js
{
  role: "Quantitative Researcher",
  org: "Some Firm",
  period: "June 2027 – Present",
  current: true,
  tags: ["Python", "Backtesting"],
  bullets: ["What you did and the number it moved."],
}
```

## Certification badges

`CERTIFICATIONS[].img` points at `images/certifications/`. That folder is empty, so each badge currently renders a dashed placeholder tile with the issuer name. Drop a PNG at the path listed in the array and it replaces the placeholder automatically — no code change.

## Notes

- Responsive breakpoints: mobile (base), 768px, 1024px, max width 1200px.
- `Ctrl/Cmd+P` prints a clean light-mode version with the nav and ticker hidden.
- Fonts (Inter, JetBrains Mono) load from Google Fonts with system fallbacks.
