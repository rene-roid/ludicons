import { type SVGProps, useId } from 'react'

export interface BowlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Strike! The ball rolls back for a run-up, then bowls straight into the pin, which goes spinning away through the
// air; the ball sits there alone, whole, until a new pin is set down in front of it. While it plays, the ball is a
// full stand-in circle, and a mask that rides with the pin keeps the gap between them.
const css = `
.la-bowling { overflow: visible; }
.la-bowling .la-bowling__holes { transform-box: view-box; transform-origin: 10.03px 14px; }
.la-bowling .la-bowling__pin { transform-box: view-box; transform-origin: 18px 14px; }
.la-bowling .la-bowling__fx-ball { opacity: 0; }
.la-bowling:hover .la-bowling__arc, .la-bowling.la-on .la-bowling__arc { animation: la-bowling-arc 1.3s steps(1, end) both; }
.la-bowling:hover .la-bowling__fx-ball, .la-bowling.la-on .la-bowling__fx-ball { animation: la-bowling-whole 1.3s steps(1, end) both; }
.la-bowling:hover .la-bowling__roll, .la-bowling.la-on .la-bowling__roll { animation: la-bowling-roll 1.3s both; }
.la-bowling:hover .la-bowling__holes, .la-bowling.la-on .la-bowling__holes { animation: la-bowling-spin 1.3s both; }
.la-bowling:hover .la-bowling__pin, .la-bowling.la-on .la-bowling__pin { animation: la-bowling-pin 1.3s both; }
@keyframes la-bowling-arc {
  0% { opacity: 1; }
  0.46% { opacity: 0; }
  99.54%, 100% { opacity: 1; }
}
@keyframes la-bowling-whole {
  0% { opacity: 0; }
  0.46% { opacity: 1; }
  99.54%, 100% { opacity: 0; }
}
@keyframes la-bowling-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { transform: translateX(-9.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  30% { transform: translateX(-5.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.15%, 100% { transform: none; }
}
@keyframes la-bowling-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.77% { transform: rotate(-120deg); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  30% { transform: rotate(-65deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.15%, 100% { transform: none; }
}
@keyframes la-bowling-pin {
  0%, 29.62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .5, .6, 1); }
  39.23% { opacity: 1; transform: translate(5px, -9px) rotate(75deg); animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  50.77% { opacity: 1; transform: translate(11px, -15px) rotate(190deg); animation-timing-function: steps(1, end); }
  50.85% { opacity: 0; transform: translateY(-26px); animation-timing-function: steps(1, end); }
  64.62% { opacity: 1; transform: translateY(-26px); animation-timing-function: cubic-bezier(.4, 0, .7, .9); }
  76.92% { opacity: 1; transform: translateY(-3px); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  85.38%, 100% { opacity: 1; transform: none; }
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
