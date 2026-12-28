import { type SVGProps, useId } from 'react'

export interface TagCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tag settings: the cog winds back and turns in three hard clicks, each one driving the colour further across
// the tag from its hole until it is solid, and then the colour runs back into the hole.
const css = `
.la-tag-cog .la-tag-cog__fx-ink { opacity: 0; }
.la-tag-cog .la-tag-cog__cog { transform-box: view-box; transform-origin: 17.998px 12.996px; }
.la-tag-cog .la-tag-cog__fx-ink-from, .la-tag-cog .la-tag-cog__fx-ink-hole { transform-box: view-box; transform-origin: 7.5px 7.5px; }
.la-tag-cog:hover .la-tag-cog__cog, .la-tag-cog.la-on .la-tag-cog__cog { animation: la-tag-cog-turn 1s both; }
.la-tag-cog:hover .la-tag-cog__hole, .la-tag-cog.la-on .la-tag-cog__hole { animation: la-tag-cog-hole 1s both; }
.la-tag-cog:hover .la-tag-cog__fx-ink, .la-tag-cog.la-on .la-tag-cog__fx-ink { animation: la-tag-cog-ink 1s both; }
.la-tag-cog:hover .la-tag-cog__fx-ink-from, .la-tag-cog.la-on .la-tag-cog__fx-ink-from { animation: la-tag-cog-from 1s both; }
.la-tag-cog:hover .la-tag-cog__fx-ink-hole, .la-tag-cog.la-on .la-tag-cog__fx-ink-hole { animation: la-tag-cog-cut 1s both; }
@keyframes la-tag-cog-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10%, 12% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  26%, 30% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  43%, 47% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  60% { transform: rotate(135deg); animation-timing-function: steps(1, end); }
  60.5%, 100% { transform: none; }
}
@keyframes la-tag-cog-hole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  17% { opacity: 0; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 1; }
}
@keyframes la-tag-cog-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-tag-cog-from {
  0%, 13% { transform: scale(.02); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  26%, 30% { transform: scale(.42); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  43%, 47% { transform: scale(.7); animation-timing-function: cubic-bezier(.5, 0, .1, 1); }
  60%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  95%, 100% { transform: scale(.1); }
}
@keyframes la-tag-cog-cut {
  0%, 66% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-tag-cog .la-tag-cog__cog, .la-tag-cog .la-tag-cog__hole, .la-tag-cog .la-tag-cog__fx-ink, .la-tag-cog .la-tag-cog__fx-ink-from, .la-tag-cog .la-tag-cog__fx-ink-hole { animation: none !important; } }
`

export function TagCogIcon({ size = 24, animate, className, ...props }: TagCogIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-tag-cog-ink-${uid}`

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-tag-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={inkId}>
          <circle className="la-tag-cog__fx-ink-from" cx="7.5" cy="7.5" r="15" fill="#fff" stroke="none" />
          <circle className="la-tag-cog__fx-ink-hole" cx="7.5" cy="7.5" r="1.7" fill="#000" stroke="none" />
          <circle cx="18" cy="13" r="5.8" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-tag-cog__cog">
        <path d="m15.226 11.848-.923-.383" />
        <path d="m15.226 14.144-.923.383" />
        <path d="m16.468 9.301.382.923" />
        <path d="m16.85 15.768-.383.924" />
        <path d="m19.146 10.224.383-.923" />
        <path d="m19.528 16.692-.382-.924" />
        <path d="m20.771 11.848.924-.383" />
        <path d="m20.771 14.144.924.383" />
        <circle cx="17.998" cy="12.996" r="3" />
      </g>
      <path d="m15.5 5.5-2.914-2.914A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l.79-.79" />
      <circle className="la-tag-cog__hole" cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      <g className="la-tag-cog__fx-ink" mask={`url(#${inkId})`}>
        <path className="la-tag-cog__fx-ink-in" fill="currentColor" stroke="none" d="M15.5 5.5 12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l.79-.79L18 13z" />
      </g>
    </svg>
  )
}

export default TagCogIcon
