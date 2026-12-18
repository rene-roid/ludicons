import { useId, type SVGProps } from 'react'

export interface CircleLetterZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped: circle-letter-a's tap with the Z: the letter is pushed in, and as it bottoms out the button
// inverts, the Z showing through in reverse, and the ink spreads to the rim; it holds, selected, then lets go: the
// Z turns back at once and the ink drains out into the rim.
const css = `
.la-circle-letter-z .la-circle-letter-z__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-z .la-circle-letter-z__fx-flood, .la-circle-letter-z .la-circle-letter-z__flood, .la-circle-letter-z .la-circle-letter-z__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-z .la-circle-letter-z__fx-flood { opacity: 0; }
.la-circle-letter-z:hover .la-circle-letter-z__press, .la-circle-letter-z.la-on .la-circle-letter-z__press { animation: la-circle-letter-z-press 1s both; }
.la-circle-letter-z:hover .la-circle-letter-z__fx-flood, .la-circle-letter-z.la-on .la-circle-letter-z__fx-flood { animation: la-circle-letter-z-ink 1s both; }
.la-circle-letter-z:hover .la-circle-letter-z__flood, .la-circle-letter-z.la-on .la-circle-letter-z__flood { animation: la-circle-letter-z-flood 1s both; }
.la-circle-letter-z:hover .la-circle-letter-z__hole, .la-circle-letter-z.la-on .la-circle-letter-z__hole { animation: la-circle-letter-z-hole 1s both; }
@keyframes la-circle-letter-z-press {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.6px) scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-circle-letter-z-flood {
  0%, 9.9% { transform: scale(0); animation-timing-function: linear; }
  10% { transform: scale(.66); animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-z-ink {
  0%, 9.9% { transform: scale(0); opacity: 1; animation-timing-function: linear; }
  10% { transform: scale(.66); opacity: 1; animation-timing-function: cubic-bezier(.1, .8, .25, 1); }
  30%, 96% { transform: none; opacity: 1; }
  96.1%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-z-hole {
  0%, 55% { transform: scale(0); animation-timing-function: linear; }
  55.1% { transform: scale(.78); animation-timing-function: cubic-bezier(.35, 0, .3, 1); }
  88%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-z .la-circle-letter-z__press, .la-circle-letter-z .la-circle-letter-z__fx-flood, .la-circle-letter-z .la-circle-letter-z__flood, .la-circle-letter-z .la-circle-letter-z__hole { animation: none !important; } }
`

export function CircleLetterZIcon({ size = 24, animate, className, ...props }: CircleLetterZIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-z-ink-${id}`
  const letterId = `la-circle-letter-z-letter-${id}`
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
      className={`la-circle-letter-z${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the letter and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-z__press" stroke="black">
            <path d="M9 8h5.501a.5.5 0 0 1 .37.836L9.13 15.164A.5.5 0 0 0 9.5 16H15" />
          </g>
          <circle className="la-circle-letter-z__hole" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
        </mask>
        {/* the letter: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-z__flood" cx="12" cy="12" r="10.5" fill="black" stroke="none" />
          <circle className="la-circle-letter-z__hole" cx="12" cy="12" r="10.5" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-z__fx-flood" cx="12" cy="12" r="10.5" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-z__press">
          <path d="M9 8h5.501a.5.5 0 0 1 .37.836L9.13 15.164A.5.5 0 0 0 9.5 16H15" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleLetterZIcon
