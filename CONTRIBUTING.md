# Contributing to Ludicons

Thanks for helping! Fixes, better animations, Playful versions and site improvements are all welcome. For something big,
open an issue first so nobody works on it twice.

## Set up

You need [Bun](https://bun.sh). The history is large, so a shallow clone is quicker:

```bash
git clone --depth 1 https://github.com/<you>/ludicons.git   # your fork
cd ludicons
bun install
bun run dev        # gallery at http://localhost:5173
```

## Change an animation

The bar is high: an animation has to *mean* something for its object, read clearly at 24px, never clip at the frame
edge, and return seamlessly to the static icon.

1. Edit `src/icons/animated/<name>.tsx`, or `src/icons/playful/<name>-playful.tsx` for the Playful version. Each file
   stands alone: Lucide's exact shapes, plus a `<style>` with every class and keyframe prefixed `la-<name>`.
2. The playbook in [`.claude/skills/animate-lucide-icon`](.claude/skills/animate-lucide-icon/SKILL.md) covers finding an
   idea, the file template and a cookbook of motion patterns. It is written for AI agents and just as useful to people.
3. Run `bun run check <name>` and `bun run lint-anim`, then watch it in the gallery at 24px.
4. Update the icon's line in [TRACKING.md](TRACKING.md). The site uses it as the icon's description.

`bun run filmstrip <name>` and `bun run audit <name>` look at an animation frame by frame. They need a Chromium:
`bunx playwright install chromium-headless-shell`. The pre-commit hook uses it as well to refresh the README images;
without one it says so and lets the commit through.

## Open the pull request

CI runs the same checks and builds the site and the npm package. By contributing you agree that your work is published
under the [ISC License](LICENSE).

## Release (maintainers)

1. Change `version` in `packages/ludicons/package.json` and push it to `main`. A new icon is a minor version; a removed
   or renamed one is a major version.
2. Publish a GitHub release tagged `v<version>`: `gh release create v1.2.3 --generate-notes`. The Release workflow puts
   it on npm.
