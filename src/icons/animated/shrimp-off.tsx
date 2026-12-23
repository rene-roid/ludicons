import { useId, type SVGProps } from 'react'

export interface ShrimpOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No shrimp: the slash pulls back and the shrimp is whole again, a flame licks up under it and it starts to cook, solid segment
// by segment, but the slash strikes through, puts the fire out and cuts it.
const css = `
.la-shrimp-off .la-shrimp-off__fx-flame { opacity: 0; transform-box: view-box; transform-origin: 0 4.5px; }
.la-shrimp-off .la-shrimp-off__fx-whole, .la-shrimp-off .la-shrimp-off__fx-cook-1, .la-shrimp-off .la-shrimp-off__fx-cook-2, .la-shrimp-off .la-shrimp-off__fx-cook-3 { opacity: 0; }
.la-shrimp-off:hover .la-shrimp-off__sign, .la-shrimp-off.la-on .la-shrimp-off__sign { animation: la-shrimp-off-sign 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__slash, .la-shrimp-off.la-on .la-shrimp-off__slash { animation: la-shrimp-off-slash 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-flame, .la-shrimp-off.la-on .la-shrimp-off__fx-flame { animation: la-shrimp-off-fx-flame 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-cook-1, .la-shrimp-off.la-on .la-shrimp-off__fx-cook-1 { animation: la-shrimp-off-fx-cook-1 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-cook-2, .la-shrimp-off.la-on .la-shrimp-off__fx-cook-2 { animation: la-shrimp-off-fx-cook-2 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-cook-3, .la-shrimp-off.la-on .la-shrimp-off__fx-cook-3 { animation: la-shrimp-off-fx-cook-3 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__cut, .la-shrimp-off.la-on .la-shrimp-off__cut { animation: la-shrimp-off-cut 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-whole, .la-shrimp-off.la-on .la-shrimp-off__fx-whole { animation: la-shrimp-off-fx-whole 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-whole-seam, .la-shrimp-off.la-on .la-shrimp-off__fx-whole-seam { animation: la-shrimp-off-fx-whole-seam 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-whole-eye, .la-shrimp-off.la-on .la-shrimp-off__fx-whole-eye { animation: la-shrimp-off-fx-whole-eye 1.25s both; }
.la-shrimp-off:hover .la-shrimp-off__fx-whole-tail, .la-shrimp-off.la-on .la-shrimp-off__fx-whole-tail { animation: la-shrimp-off-fx-whole-tail 1.25s both; }
@keyframes la-shrimp-off-sign {
  0%, 77.9% { transform: none; animation-timing-function: steps(1, end); }
  78% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-shrimp-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12%, 69% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shrimp-off-fx-flame {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29% { opacity: 1; transform: scale(1.06, .86) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { opacity: 1; transform: scale(.96, 1.04) skewX(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { opacity: 1; transform: scale(1.06, .86) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53% { opacity: 1; transform: scale(.96, 1.04) skewX(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61% { opacity: 1; transform: scale(1.06, .86) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; transform: none; }
}
@keyframes la-shrimp-off-fx-cook-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-fx-cook-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43% { opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-fx-cook-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  7% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-shrimp-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7% { opacity: 1; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 0; }
}
@keyframes la-shrimp-off-fx-whole-seam {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-shrimp-off-fx-whole-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  32% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-shrimp-off-fx-whole-tail {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  54% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-shrimp-off .la-shrimp-off__sign, .la-shrimp-off .la-shrimp-off__slash, .la-shrimp-off .la-shrimp-off__fx-flame, .la-shrimp-off .la-shrimp-off__fx-cook-1, .la-shrimp-off .la-shrimp-off__fx-cook-2, .la-shrimp-off .la-shrimp-off__fx-cook-3, .la-shrimp-off .la-shrimp-off__cut, .la-shrimp-off .la-shrimp-off__fx-whole, .la-shrimp-off .la-shrimp-off__fx-whole-seam, .la-shrimp-off .la-shrimp-off__fx-whole-eye, .la-shrimp-off .la-shrimp-off__fx-whole-tail { animation: none !important; } }
`

export function ShrimpOffIcon({ size = 24, animate, className, ...props }: ShrimpOffIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
        <mask id={`la-shrimp-off-seams-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M10 8a8.5 8.5 0 0 0 0 8M8 16c-2 0-4.5-4-4-6" stroke="#000" strokeWidth={1.3} />
          <circle cx="13.5" cy="12" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-shrimp-off__sign">
        {/* the uncut shrimp */}
        <g className="la-shrimp-off__fx-whole">
          <g mask={`url(#la-shrimp-off-seams-${id})`}>
            <path className="la-shrimp-off__fx-cook-1" fill="currentColor" stroke="none" d="M10 8a8.5 8.5 0 0 0 0 8h2a7 7 0 0 0 7-7V8z" />
            <path className="la-shrimp-off__fx-cook-2" fill="currentColor" stroke="none" d="M4 10c-.5 2 2 6 4 6h2a8.5 8.5 0 0 1 0-8H8.5A6.44 6.44 0 0 0 4 10z" />
            <path className="la-shrimp-off__fx-cook-3" fill="currentColor" stroke="none" d="M4 10c-.5 2 2 6 4 6h.5a2.5 2.5 0 0 0 0 5 6.5 6.5 0 0 1-5.63-3.25A6.44 6.44 0 0 1 4 10z" />
          </g>
          <path className="la-shrimp-off__fx-whole-back" d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2-.5 2.5-1" />
          <path className="la-shrimp-off__fx-whole-seam" d="M10 8a8.5 8.5 0 0 0 0 8" />
          <path className="la-shrimp-off__fx-whole-belly" d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 0 1 0-5H12a7 7 0 0 0 7-7V8" />
          <path className="la-shrimp-off__fx-whole-eye" d="M13 12h.01" />
          <path className="la-shrimp-off__fx-whole-tail" d="M8 16c-2 0-4.5-4-4-6" />
        </g>
        <g className="la-shrimp-off__cut">
          <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H13.5" />
          <path d="M11 20c-.5.5-1.12 1-2.5 1a1 1 0 0 1 0-5H12a7 7 0 0 0 3.283-.817" />
          <path d="M11 22c-.5-.5-1.12-1-2.5-1a6.5 6.5 0 0 1-5.63-3.25 6.44 6.44 0 0 1 5.236-9.744" />
          <path d="M18.04 12.54A7 7 0 0 0 19 9V8" />
          <path d="M8 16c-2 0-4.5-4-4-6" />
          <path d="M9.43 9.33A8.5 8.5 0 0 0 10 16" />
        </g>
        {/* the flame underneath */}
        <g transform="translate(18.2 19.6) scale(.95)">
          <path className="la-shrimp-off__fx-flame" fill="currentColor" stroke="none" d="M0-4C.5-2.2 3.1-1 3.1 1.4a3.1 3.1 0 0 1-6.2 0C-3.1.1-2.5-.7-1.9-1.3c.2.8.5 1.1.9 1.1C-.2-.2-.9-2.2 0-4z" />
        </g>
        <path className="la-shrimp-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default ShrimpOffIcon
