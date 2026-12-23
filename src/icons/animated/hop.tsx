import type { SVGProps } from 'react'

export interface HopIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Growing on the vine: the cone draws its scales back up under the cap, tip first, then sprouts them again tier by
// tier, each one bursting out solid and ripe before it opens and pushes the next one out, down to the tip.
const css = `
.la-hop:hover .la-hop__tier-1, .la-hop.la-on .la-hop__tier-1 { animation: la-hop-tier-1 1.15s both; }
.la-hop:hover .la-hop__tier-2, .la-hop.la-on .la-hop__tier-2 { animation: la-hop-tier-2 1.15s both; }
.la-hop:hover .la-hop__tier-3, .la-hop.la-on .la-hop__tier-3 { animation: la-hop-tier-3 1.15s both; }
.la-hop:hover .la-hop__tier-4, .la-hop.la-on .la-hop__tier-4 { animation: la-hop-tier-4 1.15s both; }
@keyframes la-hop-tier-1 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  18.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  38% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-tier-2 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  7% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  15.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  48% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-tier-3 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  11% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  11.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  58% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@keyframes la-hop-tier-4 {
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: none; fill: transparent; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7% { opacity: 1; transform: translate(-3px, -3px); fill: transparent; animation-timing-function: steps(1, end); }
  7.1% { opacity: 0; transform: translate(-3px, -3px); fill: currentColor; animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translate(-2.6px, -2.6px); fill: currentColor; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: steps(1, end); }
  74% { opacity: 1; transform: none; fill: currentColor; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84%, 100% { opacity: 1; transform: none; fill: transparent; }
}
@media (prefers-reduced-motion: reduce) { .la-hop .la-hop__tier-1, .la-hop .la-hop__tier-2, .la-hop .la-hop__tier-3, .la-hop .la-hop__tier-4 { animation: none !important; } }
`

export function HopIcon({ size = 24, animate, className, ...props }: HopIconProps) {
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
      className={`la-hop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-hop__tier-1">
        <path d="M17.99 5.52a20.8 20.8 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57" />
        <path d="M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.8 20.8 0 0 1-4.5-3.15" />
      </g>
      <g className="la-hop__tier-2">
        <path d="M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18" />
      </g>
      <g className="la-hop__tier-3">
        <path d="M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.6 16.6 0 0 1-4.08-1.36" />
        <path d="M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.6 16.6 0 0 0-1.36-4.08" />
      </g>
      <g className="la-hop__tier-4">
        <path d="M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.7 17.7 0 0 0-.9-4.87" />
      </g>
      <path d="M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88" />
      <path d="M4.93 4.93 3 3a.7.7 0 0 1 0-1" />
    </svg>
  )
}

export default HopIcon
