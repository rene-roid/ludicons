<img src="assets/icon.svg" width="64" height="64" alt="">

# lucide-animated

Created in [T3 Code](https://t3.codes).

Every [Lucide](https://lucide.dev/icons/) icon, one by one getting a hover animation. Each animated icon is a single
self-contained React file in `src/icons/animated/`.

```bash
bun install
bun run dev          # website
bun run build        # production build -> dist/
bun run status       # animation progress
bun run check        # animated icons match Lucide exactly + follow conventions
bun run filmstrip    # render animation frames to .filmstrip/filmstrip.png
bun run sync-icons   # re-vendor icons from lucide-static
```

Progress and conventions: [TRACKING.md](TRACKING.md). How to make a good animated icon:
[.claude/skills/animate-lucide-icon](.claude/skills/animate-lucide-icon/SKILL.md).
