import { type SVGProps, useId } from 'react'

export interface FlaskConicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Eureka: the liquid turns dark and fizzes, boils up the cone into the neck, and pops out of the mouth as a big puff
// of smoke; the rest sinks back and clears.
const css = `
.la-flask-conical { overflow: visible; }
.la-flask-conical__fx-brew { opacity: 0; }
.la-flask-conical__fx-bub-a, .la-flask-conical__fx-bub-b, .la-flask-conical__fx-bub-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-flask-conical__fx-puff { opacity: 0; transform-box: view-box; transform-origin: 12px -1px; }
.la-flask-conical:hover .la-flask-conical__line, .la-flask-conical.la-on .la-flask-conical__line { animation: la-flask-conical-line 1.15s both; }
.la-flask-conical:hover .la-flask-conical__fx-brew, .la-flask-conical.la-on .la-flask-conical__fx-brew { animation: la-flask-conical-brew 1.15s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-a, .la-flask-conical.la-on .la-flask-conical__fx-bub-a { animation: la-flask-conical-bub-a 1.15s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-b, .la-flask-conical.la-on .la-flask-conical__fx-bub-b { animation: la-flask-conical-bub-b 1.15s both; }
.la-flask-conical:hover .la-flask-conical__fx-bub-c, .la-flask-conical.la-on .la-flask-conical__fx-bub-c { animation: la-flask-conical-bub-c 1.15s both; }
.la-flask-conical:hover .la-flask-conical__neck, .la-flask-conical.la-on .la-flask-conical__neck { animation: la-flask-conical-neck 1.15s both; }
.la-flask-conical:hover .la-flask-conical__fx-puff, .la-flask-conical.la-on .la-flask-conical__fx-puff { animation: la-flask-conical-puff 1.15s both; }
@keyframes la-flask-conical-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  87.83%, 100% { opacity: 1; }
}
@keyframes la-flask-conical-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  2.61% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.04% { opacity: 1; transform: translateY(14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.09% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { opacity: 1; transform: translateY(1.5px); animation-timing-function: steps(1, end); }
  43.48% { opacity: 1; transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.39% { opacity: 1; transform: translateY(10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.3% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  94.87%, 100% { opacity: 0; transform: translateY(24px); }
}
@keyframes la-flask-conical-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  36.52% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  36.61% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  55.65% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  77.39% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  77.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  23.48% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  45.22% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  45.3% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  48.7% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  70.43% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  70.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  19.13% { opacity: 1; transform: scale(0.8); animation-timing-function: linear; }
  39.13% { opacity: 1; transform: translateY(-10px) scale(1.2); animation-timing-function: steps(1, end); }
  39.22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.74% { opacity: 1; transform: scale(0.8); animation-timing-function: linear; }
  61.74% { opacity: 1; transform: translateY(-10px) scale(1.2); animation-timing-function: steps(1, end); }
  61.83% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64.35% { opacity: 1; transform: scale(0.8); animation-timing-function: linear; }
  84.35% { opacity: 1; transform: translateY(-10px) scale(1.2); animation-timing-function: steps(1, end); }
  84.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-neck {
  0%, 40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.87%, 100% { transform: none; }
}
@keyframes la-flask-conical-puff {
  0% { opacity: 0; transform: translateY(4px) scale(.2); animation-timing-function: steps(1, end); }
  40.43% { opacity: 1; transform: translateY(3px) scale(.25); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.09% { opacity: 1; transform: translateY(-1px) scale(1.04); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.48% { opacity: 1; transform: translateY(-6px) scale(.35); animation-timing-function: steps(1, end); }
  83.57%, 100% { opacity: 0; transform: translateY(-6px) scale(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-flask-conical .la-flask-conical__line, .la-flask-conical .la-flask-conical__fx-brew, .la-flask-conical .la-flask-conical__fx-bub-a, .la-flask-conical .la-flask-conical__fx-bub-b, .la-flask-conical .la-flask-conical__fx-bub-c, .la-flask-conical .la-flask-conical__neck, .la-flask-conical .la-flask-conical__fx-puff { animation: none !important; } }
`

export function FlaskConicalIcon({ size = 24, animate, className, ...props }: FlaskConicalIconProps) {
  const id = `la-flask-conical-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
        <clipPath id={`${id}-glass`}><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2z" /></clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-flask-conical__fx-bub-a" cx="9" cy="19.2" r="1.5" fill="#000" stroke="none" />
          <circle className="la-flask-conical__fx-bub-b" cx="15" cy="19.6" r="1.6" fill="#000" stroke="none" />
          <circle className="la-flask-conical__fx-bub-c" cx="12.2" cy="19.8" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-flask-conical__fx-puff" fill="currentColor" stroke="none" d="M7.6 1.2A2.6 2.6 0 0 1 8-3.9 3.6 3.6 0 0 1 14.6-5.2 2.9 2.9 0 0 1 16.6.2 2.4 2.4 0 0 1 13.2 1.6 2.6 2.6 0 0 1 10 1.7 2.2 2.2 0 0 1 7.6 1.2z" />
      <g className="la-flask-conical__neck">
        <path className="la-flask-conical__line" d="M6.453 15h11.094" />
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-flask-conical__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
        </g>
      </g>
        <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
        <path d="M8.5 2h7" />
      </g>
    </svg>
  )
}

export default FlaskConicalIcon
