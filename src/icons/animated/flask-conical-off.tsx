import { type SVGProps, useId } from 'react'

export interface FlaskConicalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Experiment called off: the slash pulls out and the flask is whole again, the liquid turns dark, fizzes and boils up
// toward the neck, and just before it blows the slash strikes: it all goes out at once.
const css = `
.la-flask-conical-off__fx-brew { opacity: 0; }
.la-flask-conical-off__fx-bub-a, .la-flask-conical-off__fx-bub-b, .la-flask-conical-off__fx-bub-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-flask-conical-off__fx-whole, .la-flask-conical-off__fx-line { opacity: 0; }
.la-flask-conical-off:hover .la-flask-conical-off__jolt, .la-flask-conical-off.la-on .la-flask-conical-off__jolt { animation: la-flask-conical-off-jolt 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__cut, .la-flask-conical-off.la-on .la-flask-conical-off__cut { animation: la-flask-conical-off-cut 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-whole, .la-flask-conical-off.la-on .la-flask-conical-off__fx-whole { animation: la-flask-conical-off-whole 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-line, .la-flask-conical-off.la-on .la-flask-conical-off__fx-line { animation: la-flask-conical-off-line 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-brew, .la-flask-conical-off.la-on .la-flask-conical-off__fx-brew { animation: la-flask-conical-off-brew 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-a, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-a { animation: la-flask-conical-off-bub-a 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-b, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-b { animation: la-flask-conical-off-bub-b 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-c, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-c { animation: la-flask-conical-off-bub-c 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__slash, .la-flask-conical-off.la-on .la-flask-conical-off__slash { animation: la-flask-conical-off-slash 1.15s both; }
@keyframes la-flask-conical-off-jolt {
  0%, 60% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.35% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.61%, 100% { transform: none; }
}
@keyframes la-flask-conical-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.57% { opacity: 0; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 1; }
}
@keyframes la-flask-conical-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; }
}
@keyframes la-flask-conical-off-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  18.26%, 100% { opacity: 0; }
}
@keyframes la-flask-conical-off-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  11.3% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.74% { opacity: 1; transform: translateY(14.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04% { opacity: 1; transform: translateY(12.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.78% { opacity: 1; transform: translateY(4px); animation-timing-function: linear; }
  59.91% { opacity: 1; transform: translateY(2.5px); animation-timing-function: steps(1, end); }
  60%, 100% { opacity: 0; transform: translateY(3px); }
}
@keyframes la-flask-conical-off-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20.87% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  40% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  40.09% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  41.74% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  60.87% { opacity: 1; transform: translateY(-9px) scale(1.1); animation-timing-function: steps(1, end); }
  60.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-off-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  28.7% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  49.57% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  49.65% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  46.96% { opacity: 1; transform: scale(0.7); animation-timing-function: linear; }
  67.83% { opacity: 1; transform: translateY(-8px) scale(1.1); animation-timing-function: steps(1, end); }
  67.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-off-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  25.22% { opacity: 1; transform: scale(0.8); animation-timing-function: linear; }
  42.61% { opacity: 1; transform: translateY(-10px) scale(1.2); animation-timing-function: steps(1, end); }
  42.7% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.35% { opacity: 1; transform: scale(0.8); animation-timing-function: linear; }
  61.74% { opacity: 1; transform: translateY(-10px) scale(1.2); animation-timing-function: steps(1, end); }
  61.83%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  9.65% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: steps(1, end); }
  53.04% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flask-conical-off .la-flask-conical-off__jolt, .la-flask-conical-off .la-flask-conical-off__cut, .la-flask-conical-off .la-flask-conical-off__fx-whole, .la-flask-conical-off .la-flask-conical-off__fx-line, .la-flask-conical-off .la-flask-conical-off__fx-brew, .la-flask-conical-off .la-flask-conical-off__fx-bub-a, .la-flask-conical-off .la-flask-conical-off__fx-bub-b, .la-flask-conical-off .la-flask-conical-off__fx-bub-c, .la-flask-conical-off .la-flask-conical-off__slash { animation: none !important; } }
`

export function FlaskConicalOffIcon({ size = 24, animate, className, ...props }: FlaskConicalOffIconProps) {
  const id = `la-flask-conical-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-flask-conical-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2z" /></clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-a" cx="9" cy="19.2" r="1.5" fill="#000" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-b" cx="15" cy="19.6" r="1.6" fill="#000" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-c" cx="12.2" cy="19.8" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-flask-conical-off__jolt">
        <g className="la-flask-conical-off__cut">
          <path d="M10 2v2.343" />
          <path d="M14 2v6.343" />
          <path d="M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563" />
          <path d="M6.453 15H15" />
        </g>
        <g className="la-flask-conical-off__fx-whole">
          <path className="la-flask-conical-off__fx-line" d="M6.453 15h11.094" />
          <path className="la-flask-conical-off__fx-whole-glass" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
          <g clipPath={`url(#${id}-glass)`}>
            <g mask={`url(#${id}-fizz)`}>
              <path className="la-flask-conical-off__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
            </g>
          </g>
        </g>
        <path d="M8.5 2h7" />
        <path className="la-flask-conical-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default FlaskConicalOffIcon
