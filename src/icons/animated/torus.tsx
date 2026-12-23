import { useId } from 'react'
import type { SVGProps } from 'react'

export interface TorusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A duck float: a rubber duck squeezes up out of the hole, blinks, quacks twice and ducks back down. The ring dips as the duck
// pops up, and the duck cuts a gap in the ring's outline behind it.
const css = `
.la-torus .la-torus__fx-duck, .la-torus .la-torus__fx-gap { opacity: 0; }
.la-torus .la-torus__duck { transform-box: view-box; transform-origin: 12px 11px; }
.la-torus .la-torus__eye { transform-box: fill-box; transform-origin: center; }
.la-torus .la-torus__upper { transform-box: view-box; transform-origin: 15.2px 6.2px; }
.la-torus .la-torus__lower { transform-box: view-box; transform-origin: 15.2px 6.2px; }
.la-torus:hover .la-torus__ring, .la-torus.la-on .la-torus__ring { animation: la-torus-dip 1.3s both; }
.la-torus:hover .la-torus__duck, .la-torus.la-on .la-torus__duck { animation: la-torus-duck 1.3s both; }
.la-torus:hover .la-torus__fx-duck, .la-torus.la-on .la-torus__fx-duck { animation: la-torus-duck-on 1.3s both; }
.la-torus:hover .la-torus__fx-gap, .la-torus.la-on .la-torus__fx-gap { animation: la-torus-duck-on 1.3s both; }
.la-torus:hover .la-torus__eye, .la-torus.la-on .la-torus__eye { animation: la-torus-blink 1.3s both; }
.la-torus:hover .la-torus__upper, .la-torus.la-on .la-torus__upper { animation: la-torus-quack 1.3s both; }
.la-torus:hover .la-torus__lower, .la-torus.la-on .la-torus__lower { animation: la-torus-quack-low 1.3s both; }
@keyframes la-torus-dip {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  18% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 100% { transform: none; }
}
@keyframes la-torus-duck {
  0%, 6% { transform: translate(0px, 9.5px) scale(.4); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  20%, 70% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  82% { transform: translate(0px, 9.5px) scale(.4); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-torus-duck-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  82% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-torus-blink {
  0%, 28% { transform: none; animation-timing-function: steps(1, end); }
  29% { transform: scaleY(.15); animation-timing-function: steps(1, end); }
  34%, 100% { transform: none; }
}
@keyframes la-torus-quack {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  59% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65%, 100% { transform: none; }
}
@keyframes la-torus-quack-low {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52%, 55% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  59% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-torus .la-torus__ring, .la-torus .la-torus__duck, .la-torus .la-torus__fx-duck, .la-torus .la-torus__fx-gap, .la-torus .la-torus__eye, .la-torus .la-torus__upper, .la-torus .la-torus__lower { animation: none !important; } }
`

export function TorusIcon({ size = 24, animate, className, ...props }: TorusIconProps) {
  const id = `la-torus-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-torus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-back)`}>
            <g className="la-torus__duck"><path className="la-torus__fx-gap" d="M10.3 13V8.6A3.6 3.6 0 1 1 15.2 6.9q-1.4 1-1.4 2.3V13zM15.2 6.1h3.2" fill="#000" stroke="#000" strokeWidth={3} /></g>
          </g>
        </mask>
        <clipPath id={`${id}-back`}><path d="M0-6h24v17H0z" /></clipPath>
        <clipPath id={`${id}-hole`}><path d="M0-6h24v17H14a2 1 0 0 1-4 0H0z" /></clipPath>
        <mask id={`${id}-eye`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-torus__eye" cx="13.6" cy="5" r=".95" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-torus__ring">
        <g mask={`url(#${id}-behind)`}>
          <ellipse cx="12" cy="11" rx="3" ry="2" />
          <ellipse cx="12" cy="12.5" rx="10" ry="8.5" />
        </g>
        <g clipPath={`url(#${id}-hole)`}>
          <g className="la-torus__duck">
            <path className="la-torus__fx-duck" d="M10.3 13V8.6A3.6 3.6 0 1 1 15.2 6.9q-1.4 1-1.4 2.3V13z" fill="currentColor" stroke="none" mask={`url(#${id}-eye)`} />
            <g className="la-torus__upper"><path className="la-torus__fx-duck" d="M15.2 6.1h3.2" /></g>
            <g className="la-torus__lower"><path className="la-torus__fx-duck" d="M15.2 6.4h2.6" /></g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TorusIcon
