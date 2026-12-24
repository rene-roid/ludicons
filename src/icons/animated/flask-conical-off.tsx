import { type SVGProps, useId } from 'react'

export interface FlaskConicalOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Called off: the slash pulls out and dark liquid wells up in the whole flask, fizzing; the slash strikes through it
// and the liquid drains away. The gap beside the slash is cut by a mask that runs with it.
const css = `
.la-flask-conical-off .la-flask-conical-off__fx-brew, .la-flask-conical-off .la-flask-conical-off__fx-whole { opacity: 0; }
.la-flask-conical-off .la-flask-conical-off__fx-bub-a, .la-flask-conical-off .la-flask-conical-off__fx-bub-b, .la-flask-conical-off .la-flask-conical-off__fx-bub-c { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-flask-conical-off:hover .la-flask-conical-off__cut, .la-flask-conical-off.la-on .la-flask-conical-off__cut { animation: la-flask-conical-off-cut 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-whole, .la-flask-conical-off.la-on .la-flask-conical-off__fx-whole { animation: la-flask-conical-off-whole 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__slash, .la-flask-conical-off.la-on .la-flask-conical-off__slash { animation: la-flask-conical-off-slash 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-brew, .la-flask-conical-off.la-on .la-flask-conical-off__fx-brew { animation: la-flask-conical-off-brew 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-a, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-a { animation: la-flask-conical-off-bub-a 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-b, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-b { animation: la-flask-conical-off-bub-b 1.15s both; }
.la-flask-conical-off:hover .la-flask-conical-off__fx-bub-c, .la-flask-conical-off.la-on .la-flask-conical-off__fx-bub-c { animation: la-flask-conical-off-bub-c 1.15s both; }
@keyframes la-flask-conical-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  15.74% { opacity: 0; animation-timing-function: steps(1, end); }
  50.43%, 100% { opacity: 1; }
}
@keyframes la-flask-conical-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  96.52%, 100% { opacity: 0; }
}
@keyframes la-flask-conical-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.74% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  50.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  61.74%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-flask-conical-off-brew {
  0% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  7.83% { opacity: 1; transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  36.52%, 60% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  90.43% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  90.61%, 100% { opacity: 0; transform: translateY(23px); }
}
@keyframes la-flask-conical-off-bub-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  25.22% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  36.52% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  53.91% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  54.09%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-off-bub-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  33.04% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  44.35% { opacity: 1; transform: translateY(-2.4499999999999997px); animation-timing-function: linear; }
  61.74% { opacity: 1; transform: translateY(-7px) scale(1.1); animation-timing-function: steps(1, end); }
  61.91%, 100% { opacity: 0; transform: none; }
}
@keyframes la-flask-conical-off-bub-c {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.3, .4, .7, 1); }
  51.3% { opacity: 1; transform: translateY(-2.275px); animation-timing-function: linear; }
  68.7% { opacity: 1; transform: translateY(-6.5px) scale(1.1); animation-timing-function: steps(1, end); }
  68.87%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-flask-conical-off .la-flask-conical-off__cut, .la-flask-conical-off .la-flask-conical-off__fx-whole, .la-flask-conical-off .la-flask-conical-off__slash, .la-flask-conical-off .la-flask-conical-off__fx-brew, .la-flask-conical-off .la-flask-conical-off__fx-bub-a, .la-flask-conical-off .la-flask-conical-off__fx-bub-b, .la-flask-conical-off .la-flask-conical-off__fx-bub-c { animation: none !important; } }
`

export function FlaskConicalOffIcon({ size = 24, animate, className, ...props }: FlaskConicalOffIconProps) {
  const id = `la-flask-conical-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-glass`}>
          <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2z" />
        </clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-a" cx="9" cy="19.2" r="1.5" fill="#000" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-b" cx="15" cy="19.4" r="1.6" fill="#000" stroke="none" />
          <circle className="la-flask-conical-off__fx-bub-c" cx="12.2" cy="19.8" r="1.4" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-flask-conical-off__slash" pathLength={1} stroke="#000" strokeWidth={5} d="m3.77 .23 20 20" />
        </mask>
      </defs>
      <g className="la-flask-conical-off__cut">
        <path d="M10 2v2.343" />
        <path d="M14 2v6.343" />
        <path d="M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563" />
      </g>
      <g mask={`url(#${id}-fizz)`}>
        <path className="la-flask-conical-off__cut" d="M6.453 15H15" />
      </g>
      <g mask={`url(#${id}-gap)`}>
        <path className="la-flask-conical-off__fx-whole" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-flask-conical-off__fx-whole" d="M6.453 15h11.094" />
        </g>
        <g clipPath={`url(#${id}-glass)`}>
          <g mask={`url(#${id}-fizz)`}>
            <path className="la-flask-conical-off__fx-brew" fill="currentColor" stroke="none" d="M0 0c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0V26H0z" />
          </g>
        </g>
      </g>
      <path d="M8.5 2h7" />
      <path className="la-flask-conical-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default FlaskConicalOffIcon
