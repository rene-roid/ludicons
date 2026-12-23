import type { SVGProps } from 'react'

export interface HopOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No hops: the slash pulls back and the cone heals; it draws its scales in and sprouts them again tier by tier,
// solid and ripe, but before the tip is out the slash cuts back down and stops it dead.
const css = `
.la-hop-off .la-hop-off__fx-hop { opacity: 0; }
.la-hop-off:hover .la-hop-off__sign, .la-hop-off.la-on .la-hop-off__sign { animation: la-hop-off-sign 1.15s both; }
.la-hop-off:hover .la-hop-off__cut, .la-hop-off.la-on .la-hop-off__cut { animation: la-hop-off-cut 1.15s both; }
.la-hop-off:hover .la-hop-off__fx-hop, .la-hop-off.la-on .la-hop-off__fx-hop { animation: la-hop-off-hop 1.15s both; }
.la-hop-off:hover .la-hop-off__slash, .la-hop-off.la-on .la-hop-off__slash { animation: la-hop-off-slash 1.15s both; }
.la-hop-off:hover .la-hop-off__fx-hop-tier-1, .la-hop-off.la-on .la-hop-off__fx-hop-tier-1 { animation: la-hop-off-hop-tier-1 1.15s both; }
.la-hop-off:hover .la-hop-off__fx-hop-tier-2, .la-hop-off.la-on .la-hop-off__fx-hop-tier-2 { animation: la-hop-off-hop-tier-2 1.15s both; }
.la-hop-off:hover .la-hop-off__fx-hop-tier-3, .la-hop-off.la-on .la-hop-off__fx-hop-tier-3 { animation: la-hop-off-hop-tier-3 1.15s both; }
.la-hop-off:hover .la-hop-off__fx-hop-tier-4, .la-hop-off.la-on .la-hop-off__fx-hop-tier-4 { animation: la-hop-off-hop-tier-4 1.15s both; }
@keyframes la-hop-off-sign {
  0%, 53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56% { transform: translate(.9px, .9px); animation-timing-function: steps(1, end); }
  69% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87%, 100% { transform: none; }
}
@keyframes la-hop-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5% { opacity: 0; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 1; }
}
@keyframes la-hop-off-hop {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 1; animation-timing-function: steps(1, end); }
  53%, 100% { opacity: 0; }
}
@keyframes la-hop-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  9%, 47% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-hop-off-hop-tier-1 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  20.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-off-hop-tier-2 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-off-hop-tier-3 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-off-hop-tier-4 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  7% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  80% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  90% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-hop-off .la-hop-off__sign, .la-hop-off .la-hop-off__cut, .la-hop-off .la-hop-off__fx-hop, .la-hop-off .la-hop-off__slash, .la-hop-off .la-hop-off__fx-hop-tier-1, .la-hop-off .la-hop-off__fx-hop-tier-2, .la-hop-off .la-hop-off__fx-hop-tier-3, .la-hop-off .la-hop-off__fx-hop-tier-4 { animation: none !important; } }
`

export function HopOffIcon({ size = 24, animate, className, ...props }: HopOffIconProps) {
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
      className={`la-hop-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hop-off__sign">
        <g className="la-hop-off__cut">
          <path d="M10.82 16.12c1.69.6 3.91.79 5.18.85.28.01.53-.09.7-.27" />
          <path d="M11.14 20.57c.52.24 2.44 1.12 4.08 1.37.46.06.86-.25.9-.71.12-1.52-.3-3.43-.5-4.28" />
          <path d="M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26" />
          <path d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25" />
          <path d="M20.57 11.14c.24.52 1.12 2.44 1.37 4.08.04.3-.08.59-.31.75" />
          <path d="M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24" />
          <path d="M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28" />
          <path d="M8.35 2.68a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17-1.5.6-4.3.98-6.07 1.05" />
        </g>
        {/* the whole, uncut hop */}
        <g className="la-hop-off__fx-hop">
          <g className="la-hop-off__fx-hop-tier-1">
            <path className="la-hop-off__fx-hop-scale" d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57" />
            <path className="la-hop-off__fx-hop-scale" d="M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.8 20.8 0 0 1-4.5-3.15" />
          </g>
          <g className="la-hop-off__fx-hop-tier-2">
            <path className="la-hop-off__fx-hop-scale" d="M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18" />
          </g>
          <g className="la-hop-off__fx-hop-tier-3">
            <path className="la-hop-off__fx-hop-scale" d="M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.6 16.6 0 0 1-4.08-1.36" />
            <path className="la-hop-off__fx-hop-scale" d="M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.6 16.6 0 0 0-1.36-4.08" />
          </g>
          <g className="la-hop-off__fx-hop-tier-4">
            <path className="la-hop-off__fx-hop-scale" d="M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.7 17.7 0 0 0-.9-4.87" />
          </g>
          <path className="la-hop-off__fx-hop-cap" d="M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88" />
          <path className="la-hop-off__fx-hop-cap" d="M4.93 4.93 3 3a.7.7 0 0 1 0-1" />
        </g>
        <path className="la-hop-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default HopOffIcon
