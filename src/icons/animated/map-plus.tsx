import type { SVGProps } from 'react'

export interface MapPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The map folds along its creases like the rest of map-*: the panels close up like an accordion, right to left, and it is
// snapped open again. The plus is folded with the last panel, flat onto its own bar, and as the map opens it is
// flung out with it and its upright swings up: one more thing on the map.
// Outline and creases move to the same poses, so they stay joined.
const css = `
.la-map-plus .la-map-plus__plus, .la-map-plus .la-map-plus__bar { transform-box: view-box; transform-origin: 18px 18px; }
.la-map-plus:hover .la-map-plus__sheet, .la-map-plus.la-on .la-map-plus__sheet { animation: la-map-plus-sheet .94s both; }
.la-map-plus:hover .la-map-plus__crease-a, .la-map-plus.la-on .la-map-plus__crease-a { animation: la-map-plus-crease-a .94s both; }
.la-map-plus:hover .la-map-plus__crease-b, .la-map-plus.la-on .la-map-plus__crease-b { animation: la-map-plus-crease-b .94s both; }
.la-map-plus:hover .la-map-plus__plus, .la-map-plus.la-on .la-map-plus__plus { animation: la-map-plus-tuck .94s both; }
.la-map-plus:hover .la-map-plus__bar, .la-map-plus.la-on .la-map-plus__bar { animation: la-map-plus-fold .94s both; }
@keyframes la-map-plus-sheet {
  0% { d: path("M11 19L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.28A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.45A2 2 0 0 1 9.89 3.45L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.72A1 1 0 0 1 21 4.62L21 12"); animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  18.09% { d: path("M11 18.93L10.12 18.14A2 2 0 0 0 8.63 18.05L5.45 20.31A1 1 0 0 1 4.2 19.58L4.2 6.82A1 1 0 0 1 4.68 5.86L8.63 3.05A2 2 0 0 1 10.12 3.14L13.48 6.16A2 2 0 0 0 14.86 6.14L17.54 3.46A1 1 0 0 1 18.6 4.02L18.6 11.4"); animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  35.11%, 50% { d: path("M11.33 18.7L10.6 17.82A2 2 0 0 0 9.4 17.76L6.96 20.44A1 1 0 0 1 6 19.88L6 7.12A1 1 0 0 1 6.37 6.09L9.4 2.76A2 2 0 0 1 10.6 2.82L13.4 6.18A2 2 0 0 0 14.6 6.24L17.04 3.56A1 1 0 0 1 18 4.12L18 11.5"); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  57.45% { d: path("M11.37 18.77L10.45 18.01A2 2 0 0 0 8.97 17.98L5.98 20.36A1 1 0 0 1 4.8 19.68L4.8 6.92A1 1 0 0 1 5.25 5.94L8.97 2.98A2 2 0 0 1 10.45 3.01L13.95 5.89A2 2 0 0 0 15.49 5.95L18.72 3.69A1 1 0 0 1 20 4.42L20 11.8"); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  84.04%, 100% { d: path("M11 19L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.28A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.45A2 2 0 0 1 9.89 3.45L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.72A1 1 0 0 1 21 4.62L21 12"); }
}
@keyframes la-map-plus-crease-a {
  0% { d: path("M9 3.24L9 18.24"); animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  18.09% { d: path("M9.4 2.74L9.4 17.74"); animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  35.11%, 50% { d: path("M10 2.34L10 17.34"); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  57.45% { d: path("M9.7 2.64L9.7 17.64"); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  84.04%, 100% { d: path("M9 3.24L9 18.24"); }
}
@keyframes la-map-plus-crease-b {
  0% { d: path("M15 5.76L15 12"); animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  18.09% { d: path("M14.2 6.56L14.2 12.8"); animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  35.11%, 50% { d: path("M14 6.66L14 12.9"); animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  57.45% { d: path("M14.7 6.26L14.7 12.5"); animation-timing-function: cubic-bezier(.2, .4, .3, 1); }
  84.04%, 100% { d: path("M15 5.76L15 12"); }
}
@keyframes la-map-plus-tuck {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  18.09% { transform: translateX(-1.4px) scale(.85); stroke-width: 2.35px; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  35.11%, 51.06% { transform: translateX(-2px) scale(.7); stroke-width: 2.86px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.6%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-map-plus-fold {
  0%, 2.13% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  24.47%, 57.45% { transform: rotate(90deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-plus .la-map-plus__sheet, .la-map-plus .la-map-plus__crease-a, .la-map-plus .la-map-plus__crease-b, .la-map-plus .la-map-plus__plus, .la-map-plus .la-map-plus__bar { animation: none !important; } }
`

export function MapPlusIcon({ size = 24, animate, className, ...props }: MapPlusIconProps) {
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
      className={`la-map-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-map-plus__sheet" d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12" />
      <path className="la-map-plus__crease-b" d="M15 5.764V12" />
      <g className="la-map-plus__plus">
        <path className="la-map-plus__bar" d="M18 15v6" />
        <path d="M21 18h-6" />
      </g>
      <path className="la-map-plus__crease-a" d="M9 3.236v15" />
    </svg>
  )
}

export default MapPlusIcon
