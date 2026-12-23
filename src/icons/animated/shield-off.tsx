import type { SVGProps } from 'react'

export interface ShieldOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls out, the shield heals and its power core lights up inside it; then the slash strikes through and the
// core flickers and dies.
const css = `
.la-shield-off .la-shield-off__fx-whole { opacity: 0; }
.la-shield-off .la-shield-off__fx-core { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-off:hover .la-shield-off__all, .la-shield-off.la-on .la-shield-off__all { animation: la-shield-off-all 1.1s both; }
.la-shield-off:hover .la-shield-off__slash, .la-shield-off.la-on .la-shield-off__slash { animation: la-shield-off-slash 1.1s both; }
.la-shield-off:hover .la-shield-off__cut, .la-shield-off.la-on .la-shield-off__cut { animation: la-shield-off-cut 1.1s steps(1, end) both; }
.la-shield-off:hover .la-shield-off__fx-whole, .la-shield-off.la-on .la-shield-off__fx-whole { animation: la-shield-off-fx-whole 1.1s steps(1, end) both; }
.la-shield-off:hover .la-shield-off__fx-core, .la-shield-off.la-on .la-shield-off__fx-core { animation: la-shield-off-fx-core 1.1s both; }
@keyframes la-shield-off-all {
  0%, 67.9% { transform: none; animation-timing-function: steps(1, end); }
  68% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-shield-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  15% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  15.1%, 59.9% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-shield-off-cut {
  0% { opacity: 1; }
  11% { opacity: 0; }
  66%, 100% { opacity: 1; }
}
@keyframes la-shield-off-fx-whole {
  0% { opacity: 0; }
  11% { opacity: 1; }
  66%, 100% { opacity: 0; }
}
@keyframes la-shield-off-fx-core {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  18% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 48% { opacity: 1; transform: scale(.68); animation-timing-function: steps(1, end); }
  48.1% { opacity: 0; transform: scale(.68); animation-timing-function: steps(1, end); }
  54% { opacity: 1; transform: scale(.68); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scale(.68); }
}
@media (prefers-reduced-motion: reduce) { .la-shield-off .la-shield-off__all, .la-shield-off .la-shield-off__slash, .la-shield-off .la-shield-off__cut, .la-shield-off .la-shield-off__fx-whole, .la-shield-off .la-shield-off__fx-core { animation: none !important; } }
`

export function ShieldOffIcon({ size = 24, animate, className, ...props }: ShieldOffIconProps) {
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
      className={`la-shield-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-off__all">
        <path className="la-shield-off__slash" d="m2 2 20 20" pathLength={1} />
        <g className="la-shield-off__cut">
          <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" />
          <path d="M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264" />
        </g>
        <path className="la-shield-off__fx-whole" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-off__fx-core" fill="currentColor" stroke="none" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
    </svg>
  )
}

export default ShieldOffIcon
