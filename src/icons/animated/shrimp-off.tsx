import { type SVGProps, useId } from 'react'

export interface ShrimpOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No shrimp: the slash pulls out and the shrimp is whole again, the colour runs through it from head to tail, and
// the slash strikes across it; the colour parts from the cut and drains away to both sides.
const css = `
.la-shrimp-off .la-shrimp-off__fx-whole { opacity: 0; }
.la-shrimp-off .la-shrimp-off__fx-pink { opacity: 0; }
.la-shrimp-off:hover .la-shrimp-off__sign, .la-shrimp-off.la-on .la-shrimp-off__sign { animation: la-shrimp-off-sign 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__slash, .la-shrimp-off.la-on .la-shrimp-off__slash { animation: la-shrimp-off-slash 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__cut, .la-shrimp-off.la-on .la-shrimp-off__cut { animation: la-shrimp-off-cut 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-whole, .la-shrimp-off.la-on .la-shrimp-off__fx-whole { animation: la-shrimp-off-fx-whole 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-pink, .la-shrimp-off.la-on .la-shrimp-off__fx-pink { animation: la-shrimp-off-fx-pink 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__run, .la-shrimp-off.la-on .la-shrimp-off__run { animation: la-shrimp-off-run 1.1s both; }
.la-shrimp-off:hover .la-shrimp-off__slit, .la-shrimp-off.la-on .la-shrimp-off__slit { animation: la-shrimp-off-slit 1.1s both; }
@keyframes la-shrimp-off-sign {
  0%, 55.91% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  60% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.55%, 100% { transform: none; }
}
@keyframes la-shrimp-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.09% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shrimp-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 1; }
}
@keyframes la-shrimp-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  57.27%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-fx-pink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  97.73%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-run {
  0%, 10% { transform: translate(19px, 0px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  41.82%, 100% { transform: none; }
}
@keyframes la-shrimp-off-slit {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: steps(1, end); }
  47.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  57.27%, 65.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 26; }
}
@media (prefers-reduced-motion: reduce) { .la-shrimp-off .la-shrimp-off__sign, .la-shrimp-off .la-shrimp-off__slash, .la-shrimp-off .la-shrimp-off__cut, .la-shrimp-off .la-shrimp-off__fx-whole, .la-shrimp-off .la-shrimp-off__fx-pink, .la-shrimp-off .la-shrimp-off__run, .la-shrimp-off .la-shrimp-off__slit { animation: none !important; } }
`

export function ShrimpOffIcon({ size = 24, animate, className, ...props }: ShrimpOffIconProps) {
  const id = `la-shrimp-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-shrimp-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-run`}>
          <rect className="la-shrimp-off__run" x="1.5" y="6" width="18.5" height="18" />
        </clipPath>
        <mask id={`${id}-seams`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.8" d="M10 8a8.5 8.5 0 0 0 0 8M8 16c-2 0-4.5-4-4-6" />
          <circle cx="13" cy="12" r="1.2" fill="#000" stroke="none" />
          <path className="la-shrimp-off__slit" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-shrimp-off__fx-pink">
            <rect className="la-shrimp-off__run" x="1.5" y="6" width="18.5" height="18" fill="#000" stroke="none" />
          </g>
          <path className="la-shrimp-off__slit" pathLength={1} stroke="#fff" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-shrimp-off__sign">
        <g className="la-shrimp-off__cut">
          <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H13.5" />
          <path d="M11 20c-.5.5-1.12 1-2.5 1a1 1 0 0 1 0-5H12a7 7 0 0 0 3.283-.817" />
          <path d="M11 22c-.5-.5-1.12-1-2.5-1a6.5 6.5 0 0 1-5.63-3.25 6.44 6.44 0 0 1 5.236-9.744" />
          <path d="M18.04 12.54A7 7 0 0 0 19 9V8" />
          <g mask={`url(#${id}-dry)`}>
            <path d="M8 16c-2 0-4.5-4-4-6" />
            <path d="M9.43 9.33A8.5 8.5 0 0 0 10 16" />
          </g>
        </g>
        <g className="la-shrimp-off__fx-whole">
          <path className="la-shrimp-off__fx-whole-line" d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2-.5 2.5-1" />
          <path className="la-shrimp-off__fx-whole-line" d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 0 1 0-5H12a7 7 0 0 0 7-7V8" />
          <g mask={`url(#${id}-dry)`}>
            <path className="la-shrimp-off__fx-whole-line" d="M10 8a8.5 8.5 0 0 0 0 8M8 16c-2 0-4.5-4-4-6M13 12h.01" />
          </g>
        </g>
        <g mask={`url(#${id}-seams)`}>
          <g clipPath={`url(#${id}-run)`}>
            <path className="la-shrimp-off__fx-pink" fill="currentColor" stroke="none" d="M19 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21a2.5 2.5 0 0 1 0-5H12a7 7 0 0 0 7-7z" />
          </g>
        </g>
        <path className="la-shrimp-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default ShrimpOffIcon
