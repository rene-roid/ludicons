import type { SVGProps } from 'react'

export interface ShieldOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls out and the shield heals whole; it leans back to bash, but the slash strikes through it halfway
// and stops it dead.
const css = `
.la-shield-off .la-shield-off__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-off .la-shield-off__fx-whole { opacity: 0; }
.la-shield-off:hover .la-shield-off__all, .la-shield-off.la-on .la-shield-off__all { animation: la-shield-off-jolt 1s both; }
.la-shield-off:hover .la-shield-off__guard, .la-shield-off.la-on .la-shield-off__guard { animation: la-shield-off-guard 1s both; }
.la-shield-off:hover .la-shield-off__slash, .la-shield-off.la-on .la-shield-off__slash { animation: la-shield-off-slash 1s both; }
.la-shield-off:hover .la-shield-off__cut, .la-shield-off.la-on .la-shield-off__cut { animation: la-shield-off-cut 1s steps(1, end) both; }
.la-shield-off:hover .la-shield-off__fx-whole, .la-shield-off.la-on .la-shield-off__fx-whole { animation: la-shield-off-whole 1s steps(1, end) both; }
@keyframes la-shield-off-jolt {
  0%, 52% { transform: none; animation-timing-function: steps(1, end); }
  54%, 62% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-off-guard {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  32%, 40% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50%, 100% { transform: none; }
}
@keyframes la-shield-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  16% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  16.1%, 44% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: steps(1, end); }
  44.1% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  52%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-shield-off-cut {
  0%, 11.9% { opacity: 1; }
  12%, 49.9% { opacity: 0; }
  50%, 100% { opacity: 1; }
}
@keyframes la-shield-off-whole {
  0%, 11.9% { opacity: 0; }
  12%, 49.9% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-off .la-shield-off__all, .la-shield-off .la-shield-off__guard, .la-shield-off .la-shield-off__slash, .la-shield-off .la-shield-off__cut, .la-shield-off .la-shield-off__fx-whole { animation: none !important; } }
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
        <g className="la-shield-off__guard">
          <g className="la-shield-off__cut">
            <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" />
            <path d="M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264" />
          </g>
          <path className="la-shield-off__fx-whole" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldOffIcon
