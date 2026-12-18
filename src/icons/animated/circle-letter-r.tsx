import { useId, type SVGProps } from 'react'

export interface CircleLetterRIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped: circle-letter-a's tap with the R: the letter is pushed in, and as it bottoms out the button
// inverts, the R showing through in reverse, and the ink spreads to the rim; it holds, selected, then lets go: the
// R turns back at once and the ink drains out into the rim.
const css = `
.la-circle-letter-r .la-circle-letter-r__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-r .la-circle-letter-r__fx-flood, .la-circle-letter-r .la-circle-letter-r__flood, .la-circle-letter-r .la-circle-letter-r__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-r .la-circle-letter-r__fx-flood { opacity: 0; }
.la-circle-letter-r:hover .la-circle-letter-r__press, .la-circle-letter-r.la-on .la-circle-letter-r__press { animation: la-circle-letter-r-press 1s both; }
.la-circle-letter-r:hover .la-circle-letter-r__fx-flood, .la-circle-letter-r.la-on .la-circle-letter-r__fx-flood { animation: la-circle-letter-r-ink 1s both; }
.la-circle-letter-r:hover .la-circle-letter-r__flood, .la-circle-letter-r.la-on .la-circle-letter-r__flood { animation: la-circle-letter-r-flood 1s both; }
.la-circle-letter-r:hover .la-circle-letter-r__hole, .la-circle-letter-r.la-on .la-circle-letter-r__hole { animation: la-circle-letter-r-hole 1s both; }
@keyframes la-circle-letter-r-press {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.6px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-circle-letter-r-flood {
  0%, 9.9% { transform: scale(0); animation-timing-function: linear; }
  10% { transform: scale(.66); animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-r-ink {
  0%, 9.9% { transform: scale(0); opacity: 1; animation-timing-function: linear; }
  10% { transform: scale(.66); opacity: 1; animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; opacity: 1; }
  96.1%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-r-hole {
  0%, 55% { transform: scale(0); animation-timing-function: linear; }
  55.1% { transform: scale(.78); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  88%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-r .la-circle-letter-r__press, .la-circle-letter-r .la-circle-letter-r__fx-flood, .la-circle-letter-r .la-circle-letter-r__flood, .la-circle-letter-r .la-circle-letter-r__hole { animation: none !important; } }
`

export function CircleLetterRIcon({ size = 24, animate, className, ...props }: CircleLetterRIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-r-ink-${id}`
  const letterId = `la-circle-letter-r-letter-${id}`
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
      className={`la-circle-letter-r${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the letter and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-r__press" stroke="black">
            <path d="m11 12 4 4" />
            <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
          </g>
          <circle className="la-circle-letter-r__hole" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
        </mask>
        {/* the letter: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-r__flood" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
          <circle className="la-circle-letter-r__hole" cx="12" cy="12" r="10.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-r__fx-flood" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-r__press">
          <path d="m11 12 4 4" />
          <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleLetterRIcon
