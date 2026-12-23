import { useId, type SVGProps } from 'react'

export interface DamIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hydro power: the sluice opens and the reservoir behind the wall sinks line by line as the river rushes away on
// the other side, which makes electricity: a lightning bolt flickers on over the water; then the reservoir fills up
// again.
const css = `
.la-dam .la-dam__fx-river { opacity: 0; }
.la-dam .la-dam__fx-bolt { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-dam:hover .la-dam__l1, .la-dam.la-on .la-dam__l1 { animation: la-dam-l1 1.2s both; }
.la-dam:hover .la-dam__l2, .la-dam.la-on .la-dam__l2 { animation: la-dam-l2 1.2s both; }
.la-dam:hover .la-dam__l3, .la-dam.la-on .la-dam__l3 { animation: la-dam-l3 1.2s both; }
.la-dam:hover .la-dam__river, .la-dam.la-on .la-dam__river { animation: la-dam-river 1.2s both; }
.la-dam:hover .la-dam__fx-river, .la-dam.la-on .la-dam__fx-river { animation: la-dam-fx-river 1.2s both; }
.la-dam:hover .la-dam__fx-river-flow, .la-dam.la-on .la-dam__fx-river-flow { animation: la-dam-fx-river-flow 1.2s both; }
.la-dam:hover .la-dam__fx-bolt, .la-dam.la-on .la-dam__fx-bolt { animation: la-dam-fx-bolt 1.2s both; }
@keyframes la-dam-l1 {
  0% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14.17% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.33% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  79.92% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  80% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  90.83% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-dam-l2 {
  0% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  25.83% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  73.25% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  73.33% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.17% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-dam-l3 {
  0% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46.67% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  66.58% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  66.67% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.5% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-dam-river {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3.33% { opacity: 0; animation-timing-function: steps(1, end); }
  96.67% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-dam-fx-river {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.33% { opacity: 1; animation-timing-function: steps(1, end); }
  96.67% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-dam-fx-river-flow {
  0% { transform: translateX(0); animation-timing-function: steps(1, end); }
  3.33% { transform: translateX(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95% { transform: translateX(20px); }
  100% { transform: translateX(20px); }
}
@keyframes la-dam-fx-bolt {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  28.33% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.67% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.75% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  47.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  65.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  74.25% { opacity: 0; transform: scale(.4); }
  100% { opacity: 0; transform: scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-dam .la-dam__l1, .la-dam .la-dam__l2, .la-dam .la-dam__l3, .la-dam .la-dam__river, .la-dam .la-dam__fx-river, .la-dam .la-dam__fx-river-flow, .la-dam .la-dam__fx-bolt { animation: none !important; } }
`

export function DamIcon({ size = 24, animate, className, ...props }: DamIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-dam${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-dam-bank-${uid}`}><path d="M10.6 0 12 24h11V0z" /></clipPath>
      </defs>
      <g className="la-dam__river">
        <path d="M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </g>
      <g clipPath={`url(#la-dam-bank-${uid})`}>
        <g className="la-dam__fx-river">
          <path className="la-dam__fx-river-flow" d="M-20.5 11c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
          <path className="la-dam__fx-river-flow" d="M-20.5 17c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2 2.5-2 5-2 2.5 2 5 2" />
        </g>
      </g>
      <path className="la-dam__fx-bolt" fill="currentColor" strokeWidth={1.2} d="M18.9 1.5l-4 4h2.8l-1.4 2.9 4.9-4.3h-3z" />
      <path className="la-dam__l2" pathLength={1} d="M2 10h4" />
      <path className="la-dam__l3" pathLength={1} d="M2 14h4" />
      <path d="M2 18h4" />
      <path className="la-dam__l1" pathLength={1} d="M2 6h4" />
      <path d="M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z" />
    </svg>
  )
}

export default DamIcon
