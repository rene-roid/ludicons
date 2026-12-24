import type { SVGProps } from 'react'

export interface MapMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A smaller one, please: the minus draws back, charges along its own line and rams the map, which is squashed up
// against the left like an accordion, panel on panel; it holds it shut for a beat, then the map springs open and
// flings the minus back out to its place. Outline and creases move to the same poses, so they stay joined.
const css = `
.la-map-minus:hover .la-map-minus__sheet, .la-map-minus.la-on .la-map-minus__sheet { animation: la-map-minus-sheet 1.05s both; }
.la-map-minus:hover .la-map-minus__crease-a, .la-map-minus.la-on .la-map-minus__crease-a { animation: la-map-minus-crease-a 1.05s both; }
.la-map-minus:hover .la-map-minus__crease-b, .la-map-minus.la-on .la-map-minus__crease-b { animation: la-map-minus-crease-b 1.05s both; }
.la-map-minus:hover .la-map-minus__minus, .la-map-minus.la-on .la-map-minus__minus { animation: la-map-minus-minus 1.05s both; }
@keyframes la-map-minus-sheet {
  0% { d: path("M11 19L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.27A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.44A2 2 0 0 1 9.89 3.44L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.73A1 1 0 0 1 21 4.62L21 14"); animation-timing-function: linear; }
  21.905% { d: path("M11 19L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.27A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.44A2 2 0 0 1 9.89 3.44L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.73A1 1 0 0 1 21 4.62L21 14"); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.095% { d: path("M7.27 18.7L6.67 17.81A2 2 0 0 0 5.73 17.81L3.77 20.74A1 1 0 0 1 3 20.28L3 7.52A1 1 0 0 1 3.29 6.46L5.73 2.81A2 2 0 0 1 6.67 2.81L8.93 6.19A2 2 0 0 0 9.87 6.19L11.83 3.26A1 1 0 0 1 12.6 3.72L12.6 13.1"); animation-timing-function: linear; }
  52.381% { d: path("M7.27 18.7L6.67 17.81A2 2 0 0 0 5.73 17.81L3.77 20.74A1 1 0 0 1 3 20.28L3 7.52A1 1 0 0 1 3.29 6.46L5.73 2.81A2 2 0 0 1 6.67 2.81L8.93 6.19A2 2 0 0 0 9.87 6.19L11.83 3.26A1 1 0 0 1 12.6 3.72L12.6 13.1"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62.857% { d: path("M11 19.03L9.83 18.57A2 2 0 0 0 7.97 18.57L4.12 20.1A1 1 0 0 1 2.6 19.08L2.6 6.32A1 1 0 0 1 3.18 5.47L7.97 3.57A2 2 0 0 1 9.83 3.57L14.27 5.33A2 2 0 0 0 16.13 5.33L19.98 3.8A1 1 0 0 1 21.5 4.82L21.5 14.2"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  80%, 100% { d: path("M11 19L9.89 18.45A2 2 0 0 0 8.11 18.45L4.45 20.27A1 1 0 0 1 3 19.38L3 6.62A1 1 0 0 1 3.55 5.72L8.11 3.44A2 2 0 0 1 9.89 3.44L14.11 5.55A2 2 0 0 0 15.89 5.55L19.55 3.73A1 1 0 0 1 21 4.62L21 14"); }
}
@keyframes la-map-minus-crease-a {
  0% { d: path("M9 3.24L9 18.24"); animation-timing-function: linear; }
  21.905% { d: path("M9 3.24L9 18.24"); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.095% { d: path("M6.2 2.34L6.2 17.34"); animation-timing-function: linear; }
  52.381% { d: path("M6.2 2.34L6.2 17.34"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62.857% { d: path("M8.9 3.44L8.9 18.44"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  80%, 100% { d: path("M9 3.24L9 18.24"); }
}
@keyframes la-map-minus-crease-b {
  0% { d: path("M15 5.76L15 14"); animation-timing-function: linear; }
  21.905% { d: path("M15 5.76L15 14"); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.095% { d: path("M9.4 6.66L9.4 14.9"); animation-timing-function: linear; }
  52.381% { d: path("M9.4 6.66L9.4 14.9"); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  62.857% { d: path("M15.2 5.46L15.2 13.7"); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  80%, 100% { d: path("M15 5.76L15 14"); }
}
@keyframes la-map-minus-minus {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.381% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.905% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  38.095% { transform: translateX(-5.1px); animation-timing-function: linear; }
  52.381% { transform: translateX(-5.1px); animation-timing-function: cubic-bezier(.6, 0, .8, .6); }
  61.905% { transform: translateX(-.4px); animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  69.524% { transform: translateX(1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.714%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-minus .la-map-minus__sheet, .la-map-minus .la-map-minus__crease-a, .la-map-minus .la-map-minus__crease-b, .la-map-minus .la-map-minus__minus { animation: none !important; } }
`

export function MapMinusIcon({ size = 24, animate, className, ...props }: MapMinusIconProps) {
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
      className={`la-map-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-map-minus__sheet" d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14" />
      <path className="la-map-minus__crease-b" d="M15 5.764V14" />
      <path className="la-map-minus__minus" d="M21 18h-6" />
      <path className="la-map-minus__crease-a" d="M9 3.236v15" />
    </svg>
  )
}

export default MapMinusIcon
