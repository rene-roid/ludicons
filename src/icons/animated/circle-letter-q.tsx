import { useId, type SVGProps } from 'react'

export interface CircleLetterQIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped: circle-letter-a's tap with the Q: the letter is pushed in, and as it bottoms out the button
// inverts, the Q showing through in reverse, and the ink spreads to the rim; it holds, selected, then lets go: the
// Q turns back at once and the ink drains out into the rim.
const css = `
.la-circle-letter-q .la-circle-letter-q__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-q .la-circle-letter-q__fx-flood, .la-circle-letter-q .la-circle-letter-q__flood, .la-circle-letter-q .la-circle-letter-q__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-q .la-circle-letter-q__fx-flood { opacity: 0; }
.la-circle-letter-q:hover .la-circle-letter-q__press, .la-circle-letter-q.la-on .la-circle-letter-q__press { animation: la-circle-letter-q-press 1s both; }
.la-circle-letter-q:hover .la-circle-letter-q__fx-flood, .la-circle-letter-q.la-on .la-circle-letter-q__fx-flood { animation: la-circle-letter-q-ink 1s both; }
.la-circle-letter-q:hover .la-circle-letter-q__flood, .la-circle-letter-q.la-on .la-circle-letter-q__flood { animation: la-circle-letter-q-flood 1s both; }
.la-circle-letter-q:hover .la-circle-letter-q__hole, .la-circle-letter-q.la-on .la-circle-letter-q__hole { animation: la-circle-letter-q-hole 1s both; }
@keyframes la-circle-letter-q-press {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.6px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-circle-letter-q-flood {
  0%, 9.9% { transform: scale(0); animation-timing-function: linear; }
  10% { transform: scale(.66); animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-q-ink {
  0%, 9.9% { transform: scale(0); opacity: 1; animation-timing-function: linear; }
  10% { transform: scale(.66); opacity: 1; animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; opacity: 1; }
  96.1%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-q-hole {
  0%, 55% { transform: scale(0); animation-timing-function: linear; }
  55.1% { transform: scale(.78); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  88%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-q .la-circle-letter-q__press, .la-circle-letter-q .la-circle-letter-q__fx-flood, .la-circle-letter-q .la-circle-letter-q__flood, .la-circle-letter-q .la-circle-letter-q__hole { animation: none !important; } }
`

export function CircleLetterQIcon({ size = 24, animate, className, ...props }: CircleLetterQIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-q-ink-${id}`
  const letterId = `la-circle-letter-q-letter-${id}`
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
      className={`la-circle-letter-q${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the letter and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-q__press" stroke="black">
            <circle cx="12" cy="12" r="4" />
            <path d="m16 16-2.5-2.5" />
          </g>
          <circle className="la-circle-letter-q__hole" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
        </mask>
        {/* the letter: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-q__flood" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
          <circle className="la-circle-letter-q__hole" cx="12" cy="12" r="10.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-q__fx-flood" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-q__press">
          <circle cx="12" cy="12" r="4" />
          <path d="m16 16-2.5-2.5" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleLetterQIcon
