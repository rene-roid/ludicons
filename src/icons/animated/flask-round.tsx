import { type SVGProps, useId } from 'react'

export interface FlaskRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reacting: dark liquid wells up in the flask past its line, fizzes with a few bubbles, and sinks back down to the
// bottom, leaving the line where it was.
const css = `
.la-flask-round .la-flask-round__fx-brew { opacity: 0; }
.la-flask-round .la-flask-round__fx-bub-a, .la-flask-round .la-flask-round__fx-bub-b, .la-flask-round .la-flask-round__fx-bub-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-flask-round:hover .la-flask-round__fx-brew, .la-flask-round.la-on .la-flask-round__fx-brew { animation: la-flask-round-brew 1s both; }
.la-flask-round:hover .la-flask-round__fx-bub-a, .la-flask-round.la-on .la-flask-round__fx-bub-a { animation: la-flask-round-bub-a 1s both; }
.la-flask-round:hover .la-flask-round__fx-bub-b, .la-flask-round.la-on .la-flask-round__fx-bub-b { animation: la-flask-round-bub-b 1s both; }
.la-flask-round:hover .la-flask-round__fx-bub-c, .la-flask-round.la-on .la-flask-round__fx-bub-c { animation: la-flask-round-bub-c 1s both; }
@keyframes la-flask-round-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  33%, 62% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  95% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  95.2%, 100% { opacity: 0; transform: translateY(23px); }
}
@keyframes la-flask-round-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  36% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  56% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  56.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-round-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  46% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  66% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  66.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-round-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  55% { opacity: 1; transform: translateY(-2.275px); animation-timing-function: linear; }
  75% { opacity: 1; transform: translateY(-6.5px) scale(1.1); animation-timing-function: steps(1, end); }
  75.2%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flask-round .la-flask-round__fx-brew, .la-flask-round .la-flask-round__fx-bub-a, .la-flask-round .la-flask-round__fx-bub-b, .la-flask-round .la-flask-round__fx-bub-c { animation: none !important; } }
`

export function FlaskRoundIcon({ size = 24, animate, className, ...props }: FlaskRoundIconProps) {
  const id = `la-flask-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flask-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <path d="M10 2v6.292a7 7 0 1 0 4 0V2z" />
        </clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-flask-round__fx-bub-a" cx="9" cy="18.6" r="1.5" fill="#000" stroke="none" />
          <circle className="la-flask-round__fx-bub-b" cx="15" cy="18.4" r="1.6" fill="#000" stroke="none" />
          <circle className="la-flask-round__fx-bub-c" cx="12" cy="19.6" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-fizz)`}>
        <path d="M5 15h14" />
      </g>
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-flask-round__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
        </g>
      </g>
      <path d="M10 2v6.292a7 7 0 1 0 4 0V2" />
      <path d="M8.5 2h7" />
    </svg>
  )
}

export default FlaskRoundIcon
