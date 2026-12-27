# tonyrreeves.com

Profile site for Tony Reeves, a science communicator and market developer. Built by Joel from the joelbmarks.com theme (December 2026).

## Rules
1. Work on branches, open PRs with `gh`, and never merge without Joel's approval in chat. A merge to `main` deploys the site.
2. Never invent facts about Tony. Unknowns stay as [bracketed gaps]; `npm run check:gaps` lists them and blocks a deploy while any remain.
3. The contact form uses Tony's own OpenSendForm key, in `src/data/site.ts`. Never use the key from joelbmarks.com.
4. The home and about copy is Tony's bio, word for word. Do not edit it without Joel's approval.
5. read https://opensendform.com/osf-integration.md before touching the form

## Stack
- Astro 7, static, GitHub Pages through GitHub Actions. npm with a committed lockfile. Node 26.
- Tailwind v4, semantic tokens only, no raw hex in components. No JavaScript framework.
- Fonts self-hosted through Astro's fonts API: Raleway (logo), Inter (UI and headings), Source Serif 4 (body).
- Icons: Phosphor through `phosphor-astro`.
- No runtime third parties except OpenSendForm in the contact form on the home page, which loads its script only when someone enters the form.
- Full theming, as on joelbmarks.com: seven presets, a light/dark/system button and an accent tint, all adjustable. Paper is the default. To lock any of them, see `src/theming/README.md`.

## Structure
- There is no contact page. The form is on the home page at `/#contact`, and the nav links to it.
- On the home page the logo in the header stays hidden until the h1 has scrolled away, then fades in (`src/lib/heading-reveal.ts`). Every other page always shows it.
- `src/assets/tony-reeves.png` is a transparent cutout. The collar and suit shoulders were extended below and beside the original photo so it fits a circle. The face is untouched. `ProfileHeader.astro` puts it beside the name and tagline.
- Copy: `src/content/pages/*.mdx`. Name, nav, social links and form key: `src/data/site.ts`.
- `src/theming/` is the shared module from joelbmarks.com. Keep it identical to that one. The style guide its README mentions was not carried over; choose a look in Display settings instead.
- Not carried over: papers, demos, RSS, diagrams, PDFs, style guide.
