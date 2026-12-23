import { useId, type SVGProps } from 'react'

export interface BusFrontIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going into service: the headlights come on, the windscreen goes dark and the destination sign lights up on it; the
// blind rolls up past the 7 and stops at 42, its route tonight. It rolls round to blank again and the lights go out.
const css = `
.la-bus-front__fx-glass, .la-bus-front__fx-lamp { opacity: 0; }
.la-bus-front__fx-lamp { transform-box: fill-box; transform-origin: center; }
.la-bus-front:hover .la-bus-front__fx-glass, .la-bus-front.la-on .la-bus-front__fx-glass { animation: la-bus-front-lit 1.2s steps(1, end) both; }
.la-bus-front:hover .la-bus-front__fx-lamp, .la-bus-front.la-on .la-bus-front__fx-lamp { animation: la-bus-front-lamp 1.2s both; }
.la-bus-front:hover .la-bus-front__sign, .la-bus-front.la-on .la-bus-front__sign { animation: la-bus-front-blank 1.2s steps(1, end) both; }
.la-bus-front:hover .la-bus-front__blind, .la-bus-front.la-on .la-bus-front__blind { animation: la-bus-front-roll 1.2s both; }
@keyframes la-bus-front-lit {
0% { opacity: 0; }
8% { opacity: 1; }
91%, 100% { opacity: 0; }
}
@keyframes la-bus-front-blank {
0% { opacity: 1; }
8% { opacity: 0; }
91%, 100% { opacity: 1; }
}
@keyframes la-bus-front-lamp {
0%, 7.9% { opacity: 0; transform: scale(.5); }
8% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
16%, 83% { opacity: 1; transform: none; animation-timing-function: ease-in; }
91% { opacity: 1; transform: scale(.5); }
91.1%, 100% { opacity: 0; transform: scale(.5); }
}
@keyframes la-bus-front-roll {
0%, 14% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
25%, 33% { transform: translateY(-9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
45%, 76% { transform: translateY(-18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
88%, 99.9% { transform: translateY(-27px); animation-timing-function: step-end; }
100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bus-front .la-bus-front__fx-glass, .la-bus-front .la-bus-front__fx-lamp, .la-bus-front .la-bus-front__sign, .la-bus-front .la-bus-front__blind { animation: none !important; } }
`

export function BusFrontIcon({ size = 24, animate, className, ...props }: BusFrontIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const blindId = `la-bus-front-blind-${uid}`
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
      className={`la-bus-front${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={blindId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-bus-front__blind" stroke="#000" strokeWidth="1.6">
            <path strokeWidth="2" d="M10 6h4M10 33h4" />
            <path d="M10.4 13.6h3.4l-2 4.8" />
            <path d="M10.4 27.4v-4.8l-2.8 3.4h3.6M13.4 23.6c.2-1.4 2.8-1.5 2.8.2 0 1.2-1.4 2-2.8 3.6h3" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${blindId})`}>
        <path className="la-bus-front__fx-glass" d="M4 11V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6z" fill="currentColor" stroke="none" />
      </g>
      <path d="M4 6 2 7" />
      <path d="M10 6h4" className="la-bus-front__sign" />
      <path d="m22 7-2-1" />
      <rect width="16" height="16" x="4" y="3" rx="2" />
      <path d="M4 11h16" />
      <path d="M8 15h.01" />
      <path d="M16 15h.01" />
      <circle className="la-bus-front__fx-lamp" cx="8" cy="15" r="2" fill="currentColor" stroke="none" />
      <circle className="la-bus-front__fx-lamp" cx="16" cy="15" r="2" fill="currentColor" stroke="none" />
      <path d="M6 19v2" />
      <path d="M18 21v-2" />
    </svg>
  )
}

export default BusFrontIcon
