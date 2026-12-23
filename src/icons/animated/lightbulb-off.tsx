import { useId } from 'react'
import type { SVGProps } from 'react'

export interface LightbulbOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights out: the slash pulls back and the glass heals, the current climbs into the filament and the bulb blazes
// solid with rays all round, like lightbulb; then the slash strikes through and it is dark at once.
const css = `
.la-lightbulb-off { overflow: visible; }
.la-lightbulb-off .la-lightbulb-off__fx-glow, .la-lightbulb-off .la-lightbulb-off__fx-rays, .la-lightbulb-off .la-lightbulb-off__fx-stem, .la-lightbulb-off .la-lightbulb-off__fx-arms, .la-lightbulb-off .la-lightbulb-off__fx-whole { opacity: 0; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-stem, .la-lightbulb-off.la-on .la-lightbulb-off__fx-stem { animation: la-lightbulb-off-stem 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-arms, .la-lightbulb-off.la-on .la-lightbulb-off__fx-arms { animation: la-lightbulb-off-arms 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-glow, .la-lightbulb-off.la-on .la-lightbulb-off__fx-glow { animation: la-lightbulb-off-glow 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-rays, .la-lightbulb-off.la-on .la-lightbulb-off__fx-rays { animation: la-lightbulb-off-rays 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__all, .la-lightbulb-off.la-on .la-lightbulb-off__all { animation: la-lightbulb-off-all 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__slash, .la-lightbulb-off.la-on .la-lightbulb-off__slash { animation: la-lightbulb-off-slash 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__cut, .la-lightbulb-off.la-on .la-lightbulb-off__cut { animation: la-lightbulb-off-cut 1.2s both; }
.la-lightbulb-off:hover .la-lightbulb-off__fx-whole, .la-lightbulb-off.la-on .la-lightbulb-off__fx-whole { animation: la-lightbulb-off-whole 1.2s both; }
@keyframes la-lightbulb-off-stem {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  21% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-off-arms {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-off-glow {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-lightbulb-off-rays {
  0% { opacity: 0; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  32% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-off-all {
  0% { transform: none; }
  62% { transform: none; animation-timing-function: steps(1, end); }
  63.5% { transform: translate(1px, 1px); }
  69% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: none; }
  100% { transform: none; }
}
@keyframes la-lightbulb-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  12% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  13% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-lightbulb-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-lightbulb-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-lightbulb-off .la-lightbulb-off__fx-stem, .la-lightbulb-off .la-lightbulb-off__fx-arms, .la-lightbulb-off .la-lightbulb-off__fx-glow, .la-lightbulb-off .la-lightbulb-off__fx-rays, .la-lightbulb-off .la-lightbulb-off__all, .la-lightbulb-off .la-lightbulb-off__slash, .la-lightbulb-off .la-lightbulb-off__cut, .la-lightbulb-off .la-lightbulb-off__fx-whole { animation: none !important; } }
`

export function LightbulbOffIcon({ size = 24, animate, className, ...props }: LightbulbOffIconProps) {
  const id = `la-lightbulb-off-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-lightbulb-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-wire`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M12 16v-6L9.4 7.4M12 10l2.6-2.6" stroke="#000" strokeWidth={1.8} />
        </mask>
      </defs>
      <g className="la-lightbulb-off__all">
      <g mask={`url(#${id}-wire)`}>
        <path className="la-lightbulb-off__fx-glow" fill="currentColor" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5 z" />
      </g>
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M2.50 8.00 0.40 8.00" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M5.28 1.28 3.80 -0.20" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M12.00 -1.50 12.00 -3.60" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M18.72 1.28 20.20 -0.20" />
      <path className="la-lightbulb-off__fx-rays" pathLength={1} d="M21.50 8.00 23.60 8.00" />
      <path className="la-lightbulb-off__fx-stem" pathLength={1} d="M12 15v-5" />
      <path className="la-lightbulb-off__fx-arms" pathLength={1} d="M12 10 9.4 7.4" />
      <path className="la-lightbulb-off__fx-arms" pathLength={1} d="M12 10l2.6-2.6" />
      <path className="la-lightbulb-off__fx-whole" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <g className="la-lightbulb-off__cut">
        <path d="M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" />
        <path d="M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" />
      </g>
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path className="la-lightbulb-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default LightbulbOffIcon
