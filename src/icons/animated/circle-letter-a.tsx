import { useId, type SVGProps } from 'react'

export interface CircleLetterAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped (shared by the circle-letters): like an answer button being picked, the letter is pushed in, and as it
// bottoms out the button inverts, the letter showing through in reverse, and the ink spreads out to fill it solid to
// the rim. It holds, selected, then lets go: the letter turns back at once and the ink drains out into the rim.
// The flood is a disc masked by the letter, and the letter is masked by the disc, so the two never overlap; a hole
// disc opening from the centre clears both masks at once. Every disc is scaled about (12, 12) on the same keyframes,
// and reaches r 10.5, under the ring's stroke, so the flood is past the ring's inner edge well before it stops.
// Flood and hole jump straight past the letter (the flood to r 6.9, clear of every glyph's ink, the hole to r 8.2, so
// the thick rim left behind stays 1.5u off the letter) and only then spread to the rim, so a glyph is never left split
// half in ink and half out: the button inverts the instant it is pressed home.
const css = `
.la-circle-letter-a .la-circle-letter-a__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-a .la-circle-letter-a__fx-flood, .la-circle-letter-a .la-circle-letter-a__flood, .la-circle-letter-a .la-circle-letter-a__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-a .la-circle-letter-a__fx-flood { opacity: 0; }
.la-circle-letter-a:hover .la-circle-letter-a__press, .la-circle-letter-a.la-on .la-circle-letter-a__press { animation: la-circle-letter-a-press 1s both; }
.la-circle-letter-a:hover .la-circle-letter-a__fx-flood, .la-circle-letter-a.la-on .la-circle-letter-a__fx-flood { animation: la-circle-letter-a-ink 1s both; }
.la-circle-letter-a:hover .la-circle-letter-a__flood, .la-circle-letter-a.la-on .la-circle-letter-a__flood { animation: la-circle-letter-a-flood 1s both; }
.la-circle-letter-a:hover .la-circle-letter-a__hole, .la-circle-letter-a.la-on .la-circle-letter-a__hole { animation: la-circle-letter-a-hole 1s both; }
@keyframes la-circle-letter-a-press {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.6px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-circle-letter-a-flood {
  0%, 9.9% { transform: scale(0); animation-timing-function: linear; }
  10% { transform: scale(.66); animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-a-ink {
  0%, 9.9% { transform: scale(0); opacity: 1; animation-timing-function: linear; }
  10% { transform: scale(.66); opacity: 1; animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; opacity: 1; }
  96.1%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-a-hole {
  0%, 55% { transform: scale(0); animation-timing-function: linear; }
  55.1% { transform: scale(.78); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  88%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-a .la-circle-letter-a__press, .la-circle-letter-a .la-circle-letter-a__fx-flood, .la-circle-letter-a .la-circle-letter-a__flood, .la-circle-letter-a .la-circle-letter-a__hole { animation: none !important; } }
`

export function CircleLetterAIcon({ size = 24, animate, className, ...props }: CircleLetterAIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-a-ink-${id}`
  const letterId = `la-circle-letter-a-letter-${id}`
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
      className={`la-circle-letter-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the letter and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-a__press" stroke="black">
            <path d="M15 14H9" />
            <path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094 0L16 16" />
          </g>
          <circle className="la-circle-letter-a__hole" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
        </mask>
        {/* the letter: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-a__flood" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
          <circle className="la-circle-letter-a__hole" cx="12" cy="12" r="10.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-a__fx-flood" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-a__press">
          <path d="M15 14H9" />
          <path d="m8 16 3.453-7.648a.6.6 0 0 1 1.094 0L16 16" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleLetterAIcon
