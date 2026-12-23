import { type SVGProps, useId } from 'react'

export interface MedalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Up the podium: the medal comes forward as a big solid coin that says 3, then 2, then with the biggest jump 1, which
// it holds up proudly before it hangs back on its ribbon.
const css = `
.la-medal .la-medal__fx-coin, .la-medal .la-medal__fx-room, .la-medal .la-medal__fx-three, .la-medal .la-medal__fx-two, .la-medal .la-medal__fx-one { opacity: 0; }
.la-medal .la-medal__fx-coin, .la-medal .la-medal__fx-room { transform-box: view-box; transform-origin: 12px 22px; }
.la-medal:hover .la-medal__fx-coin, .la-medal.la-on .la-medal__fx-coin { animation: la-medal-coin 1.2s both; }
.la-medal:hover .la-medal__fx-room, .la-medal.la-on .la-medal__fx-room { animation: la-medal-coin 1.2s both; }
.la-medal:hover .la-medal__fx-three, .la-medal.la-on .la-medal__fx-three { animation: la-medal-three 1.2s steps(1, end) both; }
.la-medal:hover .la-medal__fx-two, .la-medal.la-on .la-medal__fx-two { animation: la-medal-two 1.2s steps(1, end) both; }
.la-medal:hover .la-medal__fx-one, .la-medal.la-on .la-medal__fx-one { animation: la-medal-one 1.2s steps(1, end) both; }
@keyframes la-medal-coin {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12.5% { opacity: 1; transform: scale(1.36); }
  29.17% { opacity: 1; transform: scale(1.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.08% { opacity: 1; transform: scale(1.16); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { opacity: 1; transform: scale(1.36); }
  53.33% { opacity: 1; transform: scale(1.36); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.25% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { opacity: 1; transform: scale(1.52); }
  81.67% { opacity: 1; transform: scale(1.52); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94.25% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-medal-three {
  0% { opacity: 0; }
  1.67% { opacity: 1; }
  32.08% { opacity: 0; }
}
@keyframes la-medal-two {
  0% { opacity: 0; }
  32.08% { opacity: 1; }
  56.25% { opacity: 0; }
}
@keyframes la-medal-one {
  0% { opacity: 0; }
  56.25% { opacity: 1; }
  94.25% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-medal .la-medal__fx-coin, .la-medal .la-medal__fx-room, .la-medal .la-medal__fx-three, .la-medal .la-medal__fx-two, .la-medal .la-medal__fx-one { animation: none !important; } }
`

export function MedalIcon({ size = 24, animate, className, ...props }: MedalIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const numId = `la-medal-num-${uid}`
  const roomId = `la-medal-room-${uid}`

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
      className={`la-medal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the place the numeral leaves in the coin, and the room round the coin where the ribbon gives way */}
        <mask id={numId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.6}>
            <path className="la-medal__fx-three" d="M10.2 14.3h1.9a1.3 1.3 0 0 1 0 2.6h-1.1m1.1 0a1.3 1.3 0 0 1 0 2.7h-1.9" />
            <path className="la-medal__fx-two" d="M10.3 15.3a1.6 1.6 0 0 1 3.2.2c0 1.5-3.1 2.3-3.2 4.1h3.4" />
            <path className="la-medal__fx-one" d="M10.5 15.4l1.7-1.1v5.3" />
          </g>
        </mask>
        <mask id={roomId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <circle className="la-medal__fx-room" cx="12" cy="17" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${roomId})`}>
        <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />
        <path d="M11 12 5.12 2.2" />
        <path d="m13 12 5.88-9.8" />
        <path d="M8 7h8" />
        <circle cx="12" cy="17" r="5" />
        <path d="M12 18v-2h-.5" />
      </g>
      <g className="la-medal__fx-coin">
        <g mask={`url(#${numId})`}>
          <circle className="la-medal__fx-coin-face" cx="12" cy="17" r="6" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MedalIcon
