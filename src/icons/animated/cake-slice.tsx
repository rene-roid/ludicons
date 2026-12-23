import type { SVGProps } from 'react'

export interface CakeSliceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A layer cake is stacked: the frosted top sinks onto the plate as if every layer had been eaten, then it is
// raised a storey at a time as a layer of filling is spread across under it, twice, and the cherry hops up and
// lands on top.
const css = `
.la-cake-slice .la-cake-slice__fx-stack { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-top { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-wall-l { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-wall-r { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-fill-1 { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-fill-2 { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-cherry { opacity: 0; }
.la-cake-slice .la-cake-slice__fx-ink { opacity: 0; }
.la-cake-slice:hover .la-cake-slice__slice, .la-cake-slice.la-on .la-cake-slice__slice { animation: la-cake-slice-slice 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-stack, .la-cake-slice.la-on .la-cake-slice__fx-stack { animation: la-cake-slice-fx-stack 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-top, .la-cake-slice.la-on .la-cake-slice__fx-top { animation: la-cake-slice-top 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-wall-l, .la-cake-slice.la-on .la-cake-slice__fx-wall-l { animation: la-cake-slice-wall-l 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-wall-r, .la-cake-slice.la-on .la-cake-slice__fx-wall-r { animation: la-cake-slice-wall-r 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-fill-1, .la-cake-slice.la-on .la-cake-slice__fx-fill-1 { animation: la-cake-slice-fill-1 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-fill-2, .la-cake-slice.la-on .la-cake-slice__fx-fill-2 { animation: la-cake-slice-fill-2 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-cherry, .la-cake-slice.la-on .la-cake-slice__fx-cherry { animation: la-cake-slice-cherry 1.1s both; }
.la-cake-slice:hover .la-cake-slice__fx-ink, .la-cake-slice.la-on .la-cake-slice__fx-ink { animation: la-cake-slice-ink 1.1s both; }
@keyframes la-cake-slice-slice {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  87% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-cake-slice-fx-stack {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  87% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-cake-slice-top {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  23% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; transform: translateY(4px); animation-timing-function: linear; }
  42% { opacity: 1; transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; transform: none; }
  99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cake-slice-wall-l {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 1.05; animation-timing-function: linear; }
  23% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.55; animation-timing-function: linear; }
  42% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.55; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  99.9% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-wall-r {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.974; animation-timing-function: linear; }
  23% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.974; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.512; animation-timing-function: linear; }
  42% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0.512; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  99.9% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-fill-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  5% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: steps(1, end); }
  43% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  99.9% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-fill-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.94; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
  99.9% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; }
}
@keyframes la-cake-slice-cherry {
  0%, 50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { opacity: 1; transform: translateY(-3.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { opacity: 1; transform: translateY(.6px); animation-timing-function: ease-out; }
  86% { opacity: 1; transform: none; }
  99.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cake-slice-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cake-slice .la-cake-slice__slice, .la-cake-slice .la-cake-slice__fx-stack, .la-cake-slice .la-cake-slice__fx-top, .la-cake-slice .la-cake-slice__fx-wall-l, .la-cake-slice .la-cake-slice__fx-wall-r, .la-cake-slice .la-cake-slice__fx-fill-1, .la-cake-slice .la-cake-slice__fx-fill-2, .la-cake-slice .la-cake-slice__fx-cherry, .la-cake-slice .la-cake-slice__fx-ink { animation: none !important; } }
`

export function CakeSliceIcon({ size = 24, animate, className, ...props }: CakeSliceIconProps) {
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
      className={`la-cake-slice${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cake-slice__slice">
        <path d="M16 13H3" />
        <path d="M16 17H3" />
        <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
        <circle cx="9" cy="7" r="2" />
      </g>
      {/* the same slice in pieces: plate edge, side walls that grow, two fillings, and the frosted top with its cherry */}
      <g className="la-cake-slice__fx-stack">
        <path className="la-cake-slice__fx-ink" d="M3 20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1" />
        <path className="la-cake-slice__fx-wall-l" pathLength={1} d="M3 20V12.01" />
        <path className="la-cake-slice__fx-wall-r" pathLength={1} d="M21 20V11.346" />
        <path className="la-cake-slice__fx-fill-1" pathLength={1} d="M16 13H3" />
        <path className="la-cake-slice__fx-fill-2" pathLength={1} d="M16 17H3" />
        <g className="la-cake-slice__fx-top">
          <path className="la-cake-slice__fx-ink" d="M7.2 7.9 3.812 10.4A2 2 0 0 0 3 12.01" />
          <path className="la-cake-slice__fx-ink" d="M10.4 5.6 13.478 3.377A1 1 0 0 1 14.56 3.32C18.56 5.32 21 9.346 21 11.346" />
          <circle className="la-cake-slice__fx-cherry" cx="9" cy="7" r="2" />
        </g>
      </g>
    </svg>
  )
}

export default CakeSliceIcon
