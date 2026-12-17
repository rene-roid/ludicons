import { useId, type SVGProps } from 'react'

export interface CircleLetterJIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tapped: circle-letter-a's tap with the J: the letter is pushed in, and as it comes back up a flood of ink
// spreads out from it and fills the button solid, the J left showing through in reverse; it holds, selected, then
// the ink washes out from the middle into the rim.
const css = `
.la-circle-letter-j .la-circle-letter-j__press { transform-box: fill-box; transform-origin: center; }
.la-circle-letter-j .la-circle-letter-j__fx-flood, .la-circle-letter-j .la-circle-letter-j__flood, .la-circle-letter-j .la-circle-letter-j__hole { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-circle-letter-j .la-circle-letter-j__fx-flood { opacity: 0; }
.la-circle-letter-j:hover .la-circle-letter-j__press, .la-circle-letter-j.la-on .la-circle-letter-j__press { animation: la-circle-letter-j-press 1.1s both; }
.la-circle-letter-j:hover .la-circle-letter-j__fx-flood, .la-circle-letter-j.la-on .la-circle-letter-j__fx-flood { animation: la-circle-letter-j-ink 1.1s both; }
.la-circle-letter-j:hover .la-circle-letter-j__flood, .la-circle-letter-j.la-on .la-circle-letter-j__flood { animation: la-circle-letter-j-flood 1.1s both; }
.la-circle-letter-j:hover .la-circle-letter-j__hole, .la-circle-letter-j.la-on .la-circle-letter-j__hole { animation: la-circle-letter-j-hole 1.1s both; }
@keyframes la-circle-letter-j-press {
  0% { transform: none; animation-timing-function: ease-in; }
  10% { transform: translateY(.5px) scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 100% { transform: none; }
}
@keyframes la-circle-letter-j-flood {
  0%, 9% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@keyframes la-circle-letter-j-ink {
  0%, 9% { transform: scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 96% { transform: none; opacity: 1; }
  96.1%, 100% { transform: scale(0); opacity: 0; }
}
@keyframes la-circle-letter-j-hole {
  0%, 62% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  92%, 96% { transform: none; }
  96.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-circle-letter-j .la-circle-letter-j__press, .la-circle-letter-j .la-circle-letter-j__fx-flood, .la-circle-letter-j .la-circle-letter-j__flood, .la-circle-letter-j .la-circle-letter-j__hole { animation: none !important; } }
`

export function CircleLetterJIcon({ size = 24, animate, className, ...props }: CircleLetterJIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-circle-letter-j-ink-${id}`
  const letterId = `la-circle-letter-j-letter-${id}`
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
      className={`la-circle-letter-j${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the ink: everywhere but the letter and the hole */}
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-circle-letter-j__press" stroke="black">
            <path d="M14 8v5.5a1 1 0 0 1-5 0V13" />
          </g>
          <circle className="la-circle-letter-j__hole" cx="12" cy="12" r="9.6" fill="black" stroke="none" />
        </mask>
        {/* the letter: everywhere but the ink, unless the hole has opened there */}
        <mask id={letterId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-circle-letter-j__flood" cx="12" cy="12" r="9.6" fill="black" stroke="none" />
          <circle className="la-circle-letter-j__hole" cx="12" cy="12" r="9.6" fill="white" stroke="none" />
        </mask>
      </defs>
      <circle className="la-circle-letter-j__fx-flood" cx="12" cy="12" r="9.6" fill="currentColor" stroke="none" mask={`url(#${inkId})`} />
      <g mask={`url(#${letterId})`}>
        <g className="la-circle-letter-j__press">
          <path d="M14 8v5.5a1 1 0 0 1-5 0V13" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default CircleLetterJIcon
