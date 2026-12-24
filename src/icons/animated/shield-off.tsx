import { type SVGProps, useId } from 'react'

export interface ShieldOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Protection switched off: the slash pulls out, the shield closes up and turns solid from the rim inwards; then
// the slash strikes through it and the ink parts from the cut and drains away to both sides.
const css = `
.la-shield-off .la-shield-off__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-shield-off .la-shield-off__fx-whole { opacity: 0; }
.la-shield-off .la-shield-off__fx-ink { opacity: 0; }
.la-shield-off:hover .la-shield-off__all, .la-shield-off.la-on .la-shield-off__all { animation: la-shield-off-all 1.05s both; }
.la-shield-off:hover .la-shield-off__slash, .la-shield-off.la-on .la-shield-off__slash { animation: la-shield-off-slash 1.05s both; }
.la-shield-off:hover .la-shield-off__cut, .la-shield-off.la-on .la-shield-off__cut { animation: la-shield-off-cut 1.05s both; }
.la-shield-off:hover .la-shield-off__fx-whole, .la-shield-off.la-on .la-shield-off__fx-whole { animation: la-shield-off-fx-whole 1.05s both; }
.la-shield-off:hover .la-shield-off__fx-ink, .la-shield-off.la-on .la-shield-off__fx-ink { animation: la-shield-off-fx-ink 1.05s both; }
.la-shield-off:hover .la-shield-off__hole, .la-shield-off.la-on .la-shield-off__hole { animation: la-shield-off-hole 1.05s both; }
.la-shield-off:hover .la-shield-off__slit, .la-shield-off.la-on .la-shield-off__slit { animation: la-shield-off-slit 1.05s both; }
@keyframes la-shield-off-all {
  0%, 51.9% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  56.19% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71%, 100% { transform: none; }
}
@keyframes la-shield-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15.24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  15.71% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  53.33%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-shield-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.48% { opacity: 0; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 1; }
}
@keyframes la-shield-off-fx-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.48% { opacity: 1; animation-timing-function: steps(1, end); }
  53.33%, 100% { opacity: 0; }
}
@keyframes la-shield-off-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.48% { opacity: 1; animation-timing-function: steps(1, end); }
  97.62%, 100% { opacity: 0; }
}
@keyframes la-shield-off-hole {
  0%, 10.48% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.43% { transform: scale(0); animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: none; }
}
@keyframes la-shield-off-slit {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 5; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  53.33%, 62.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.14%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 26; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-off .la-shield-off__all, .la-shield-off .la-shield-off__slash, .la-shield-off .la-shield-off__cut, .la-shield-off .la-shield-off__fx-whole, .la-shield-off .la-shield-off__fx-ink, .la-shield-off .la-shield-off__hole, .la-shield-off .la-shield-off__slit { animation: none !important; } }
`

export function ShieldOffIcon({ size = 24, animate, className, ...props }: ShieldOffIconProps) {
  const id = `la-shield-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-shield-off__hole" fill="#000" stroke="#000" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path className="la-shield-off__slit" pathLength={1} stroke="#000" strokeWidth="5" d="m2 2 20 20" />
        </mask>
      </defs>
      <g className="la-shield-off__all">
        <path className="la-shield-off__slash" pathLength={1} d="m2 2 20 20" />
        <g className="la-shield-off__cut">
          <path d="M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" />
          <path d="M9.309 3.652A12.3 12.3 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a10 10 0 0 1-.08 1.264" />
        </g>
        <path className="la-shield-off__fx-whole" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-shield-off__fx-ink" fill="currentColor" stroke="none" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        </g>
      </g>
    </svg>
  )
}

export default ShieldOffIcon
