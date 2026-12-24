import { type SVGProps, useId } from 'react'

export interface ShredderIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Top secret: the page is pulled down into the slot until it is gone while long ribbons of it pour out below, and
// then the next page drops in.
const css = `
.la-shredder { overflow: visible; }
.la-shredder .la-shredder__fx-r1 { opacity: 0; }
.la-shredder .la-shredder__fx-r2 { opacity: 0; }
.la-shredder .la-shredder__fx-r3 { opacity: 0; }
.la-shredder .la-shredder__fx-r4 { opacity: 0; }
.la-shredder:hover .la-shredder__page, .la-shredder.la-on .la-shredder__page { animation: la-shredder-page 1.2s both; }
.la-shredder:hover .la-shredder__slot, .la-shredder.la-on .la-shredder__slot { animation: la-shredder-slot 1.2s both; }
.la-shredder:hover .la-shredder__strip, .la-shredder.la-on .la-shredder__strip { animation: la-shredder-strips 1.2s both; }
.la-shredder:hover .la-shredder__fx-r1, .la-shredder.la-on .la-shredder__fx-r1 { animation: la-shredder-r1 1.2s both; }
.la-shredder:hover .la-shredder__fx-r2, .la-shredder.la-on .la-shredder__fx-r2 { animation: la-shredder-r2 1.2s both; }
.la-shredder:hover .la-shredder__fx-r3, .la-shredder.la-on .la-shredder__fx-r3 { animation: la-shredder-r3 1.2s both; }
.la-shredder:hover .la-shredder__fx-r4, .la-shredder.la-on .la-shredder__fx-r4 { animation: la-shredder-r4 1.2s both; }
@keyframes la-shredder-page {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.83% { opacity: 1; transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .8, .9); }
  57.5% { opacity: 1; transform: translateY(12.5px); animation-timing-function: steps(1, end); }
  57.58% { opacity: 0; transform: translateY(-13px); animation-timing-function: steps(1, end); }
  62.5% { opacity: 1; transform: translateY(-13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5%, 100% { opacity: 1; transform: none; }
}
@keyframes la-shredder-slot {
  0% { transform: none; animation-timing-function: linear; }
  76.25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.83% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; }
}
@keyframes la-shredder-strips {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 0; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 1; }
}
@keyframes la-shredder-r1 {
  0% { opacity: 0; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: linear; }
  7.5% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, .2, .6, 1); }
  66.67% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -25.2; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -25.2; }
}
@keyframes la-shredder-r2 {
  0% { opacity: 0; stroke-dasharray: 5 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 5 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: linear; }
  10.83% { opacity: 1; stroke-dasharray: 5 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, .2, .6, 1); }
  70% { opacity: 1; stroke-dasharray: 5 3.6 14 3.6; stroke-dashoffset: -27.2; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; stroke-dasharray: 5 3.6 14 3.6; stroke-dashoffset: -27.2; }
}
@keyframes la-shredder-r3 {
  0% { opacity: 0; stroke-dasharray: 2 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 2 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: linear; }
  14.17% { opacity: 1; stroke-dasharray: 2 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, .2, .6, 1); }
  73.33% { opacity: 1; stroke-dasharray: 2 3.6 14 3.6; stroke-dashoffset: -24.2; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; stroke-dasharray: 2 3.6 14 3.6; stroke-dashoffset: -24.2; }
}
@keyframes la-shredder-r4 {
  0% { opacity: 0; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: linear; }
  9.17% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -1; animation-timing-function: cubic-bezier(.4, .2, .6, 1); }
  68.33% { opacity: 1; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -25.2; animation-timing-function: steps(1, end); }
  83.33%, 100% { opacity: 0; stroke-dasharray: 3 3.6 14 3.6; stroke-dashoffset: -25.2; }
}
@media (prefers-reduced-motion: reduce) { .la-shredder .la-shredder__page, .la-shredder .la-shredder__slot, .la-shredder .la-shredder__strip, .la-shredder .la-shredder__fx-r1, .la-shredder .la-shredder__fx-r2, .la-shredder .la-shredder__fx-r3, .la-shredder .la-shredder__fx-r4 { animation: none !important; } }
`

export function ShredderIcon({ size = 24, animate, className, ...props }: ShredderIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-shredder${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-shredder-slot-${uid}`}><path d="M-2-16h28v29H-2z" /></clipPath>
      </defs>
      <g clipPath={`url(#la-shredder-slot-${uid})`}>
        <g className="la-shredder__page">
          <path d="M4 13V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5" />
          <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        </g>
      </g>
      <g className="la-shredder__strip">
        <path d="M10 22v-5" />
        <path d="M14 19v-2" />
        <path d="M18 20v-3" />
        <path d="M6 20v-3" />
      </g>
      <path className="la-shredder__fx-r1" d="M6 16v6" />
      <path className="la-shredder__fx-r2" d="M10 16v6" />
      <path className="la-shredder__fx-r3" d="M14 16v6" />
      <path className="la-shredder__fx-r4" d="M18 16v6" />
      <path className="la-shredder__slot" d="M2 13h20" />
    </svg>
  )
}

export default ShredderIcon
