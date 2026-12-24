import { type SVGProps, useId } from 'react'

export interface FlaskConicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reacting: dark liquid wells up in the flask past its line, fizzes with a few bubbles, and sinks back down to the
// bottom, leaving the line where it was.
const css = `
.la-flask-conical .la-flask-conical__fx-brew { opacity: 0; }
.la-flask-conical .la-flask-conical__fx-bub-a, .la-flask-conical .la-flask-conical__fx-bub-b, .la-flask-conical .la-flask-conical__fx-bub-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-flask-conical:hover .la-flask-conical__fx-brew, .la-flask-conical.la-on .la-flask-conical__fx-brew { animation: la-flask-conical-brew 1s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-a, .la-flask-conical.la-on .la-flask-conical__fx-bub-a { animation: la-flask-conical-bub-a 1s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-b, .la-flask-conical.la-on .la-flask-conical__fx-bub-b { animation: la-flask-conical-bub-b 1s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-c, .la-flask-conical.la-on .la-flask-conical__fx-bub-c { animation: la-flask-conical-bub-c 1s both; }
@keyframes la-flask-conical-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  33%, 62% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  95% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: translateY(23px); }
}
@keyframes la-flask-conical-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  36% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  56.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  46% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  66% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  66.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  55% { opacity: 1; transform: translateY(-2.275px); animation-timing-function: linear; }
  75% { opacity: 1; transform: translateY(-6.5px) scale(1.1); animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flask-conical .la-flask-conical__fx-brew, .la-flask-conical .la-flask-conical__fx-bub-a, .la-flask-conical .la-flask-conical__fx-bub-b, .la-flask-conical .la-flask-conical__fx-bub-c { animation: none !important; } }
`

export function FlaskConicalIcon({ size = 24, animate, className, ...props }: FlaskConicalIconProps) {
  const id = `la-flask-conical-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flask-conical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2z" />
        </clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-flask-conical__fx-bub-a" cx="9" cy="19.2" r="1.5" fill="#000" stroke="none" />
          <circle className="la-flask-conical__fx-bub-b" cx="15" cy="19.4" r="1.6" fill="#000" stroke="none" />
          <circle className="la-flask-conical__fx-bub-c" cx="12.2" cy="19.8" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-fizz)`}>
        <path d="M6.453 15h11.094" />
      </g>
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-flask-conical__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
        </g>
      </g>
      <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
      <path d="M8.5 2h7" />
    </svg>
  )
}

export default FlaskConicalIcon
