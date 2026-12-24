import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BowlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ball rolls back for a run-up and bowls into the pin, which tips over on its edge, hangs there and rocks back
// upright. The holes turn with the ball. While it plays, the ball is a full stand-in circle, and a mask that rides
// with the pin keeps the gap between them.
const css = `
.la-bowling { overflow: visible; }
.la-bowling .la-bowling__fx-ball { opacity: 0; }
.la-bowling .la-bowling__holes { transform-box: view-box; transform-origin: 10.03px 14px; }
.la-bowling .la-bowling__pin { transform-box: view-box; transform-origin: 20.4px 22px; }
.la-bowling:hover .la-bowling__arc, .la-bowling.la-on .la-bowling__arc { animation: la-bowling-arc 1.1s both; }
.la-bowling:hover .la-bowling__fx-ball, .la-bowling.la-on .la-bowling__fx-ball { animation: la-bowling-ball 1.1s both; }
.la-bowling:hover .la-bowling__roll, .la-bowling.la-on .la-bowling__roll { animation: la-bowling-roll 1.1s both; }
.la-bowling:hover .la-bowling__holes, .la-bowling.la-on .la-bowling__holes { animation: la-bowling-holes 1.1s both; }
.la-bowling:hover .la-bowling__pin, .la-bowling.la-on .la-bowling__pin { animation: la-bowling-pin 1.1s both; }
@keyframes la-bowling-arc {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.45% { opacity: 0; animation-timing-function: steps(1, end); }
  99.55%, 100% { opacity: 1; }
}
@keyframes la-bowling-ball {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.45% { opacity: 1; animation-timing-function: steps(1, end); }
  99.55%, 100% { opacity: 0; }
}
@keyframes la-bowling-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23.64% { transform: translateX(-4.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  39.09% { transform: translateX(-.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.55%, 100% { transform: none; }
}
@keyframes la-bowling-holes {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23.64% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  39.09% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.55%, 100% { transform: none; }
}
@keyframes la-bowling-pin {
  0%, 37.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.55% { transform: rotate(21deg); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  79.09% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bowling .la-bowling__arc, .la-bowling .la-bowling__fx-ball, .la-bowling .la-bowling__roll, .la-bowling .la-bowling__holes, .la-bowling .la-bowling__pin { animation: none !important; } }
`

export function BowlingIcon({ size = 24, animate, className, ...props }: BowlingIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gapId = `la-bowling-gap-${uid}`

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
      className={`la-bowling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={gapId} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path className="la-bowling__pin" d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" fill="#000" stroke="#000" strokeWidth={5.4} />
        </mask>
      </defs>
      <path className="la-bowling__arc" d="M11.09 6.07a8 8 0 1 0 .32 15.81" />
      <g mask={`url(#${gapId})`}>
        <g className="la-bowling__roll">
          <circle className="la-bowling__fx-ball" cx="10.03" cy="14" r="8" />
        </g>
      </g>
      <g className="la-bowling__roll">
        <g className="la-bowling__holes">
          <path d="M10 14h.01" />
          <path d="M6 13h.01" />
          <path d="M9 10h.01" />
        </g>
      </g>
      <g className="la-bowling__pin">
        <path d="M15 5c0 1.5 1 2 1 4s-2 4-2 7c0 3.057 1.11 4.945 1.633 5.666a.85.85 0 0 0 .696.334h3.257a.85.85 0 0 0 .68-.315C20.812 20.98 22 19.084 22 16c0-3-2-5-2-7s1-2.5 1-4a3 3 0 0 0-6 0" />
        <path d="M16 9h4" />
      </g>
    </svg>
  )
}

export default BowlingIcon
