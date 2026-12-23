import type { SVGProps } from 'react'

export interface DrillIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drilling into a wall: the wall comes up, the drill draws back and bores in, and its bit whirring, and chips tumble
// down in front of the wall; it pulls out and leaves a clean hole.
const css = `
.la-drill .la-drill__fx-wall, .la-drill .la-drill__fx-top, .la-drill .la-drill__fx-low, .la-drill .la-drill__fx-c1, .la-drill .la-drill__fx-c2, .la-drill .la-drill__fx-c3, .la-drill .la-drill__fx-c4, .la-drill .la-drill__fx-bit { opacity: 0; }
.la-drill .la-drill__fx-c1, .la-drill .la-drill__fx-c2, .la-drill .la-drill__fx-c3, .la-drill .la-drill__fx-c4 { transform-box: view-box; transform-origin: 0 0; }
.la-drill:hover .la-drill__body, .la-drill.la-on .la-drill__body { animation: la-drill-run-body 1.2s both; }
.la-drill:hover .la-drill__bit, .la-drill.la-on .la-drill__bit { animation: la-drill-run-bit 1.2s both; }
.la-drill:hover .la-drill__fx-wall, .la-drill.la-on .la-drill__fx-wall { animation: la-drill-wall 1.2s both; }
.la-drill:hover .la-drill__fx-top, .la-drill.la-on .la-drill__fx-top { animation: la-drill-top 1.2s both; }
.la-drill:hover .la-drill__fx-low, .la-drill.la-on .la-drill__fx-low { animation: la-drill-low 1.2s both; }
.la-drill:hover .la-drill__fx-c1, .la-drill.la-on .la-drill__fx-c1 { animation: la-drill-c1 1.2s both; }
.la-drill:hover .la-drill__fx-c2, .la-drill.la-on .la-drill__fx-c2 { animation: la-drill-c2 1.2s both; }
.la-drill:hover .la-drill__fx-c3, .la-drill.la-on .la-drill__fx-c3 { animation: la-drill-c3 1.2s both; }
.la-drill:hover .la-drill__fx-c4, .la-drill.la-on .la-drill__fx-c4 { animation: la-drill-c4 1.2s both; }
.la-drill:hover .la-drill__fx-bit, .la-drill.la-on .la-drill__fx-bit { animation: la-drill-bit 1.2s both; }
@keyframes la-drill-run-body {
  0% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10%, 14% { transform:translate(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22%, 72% { transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 88% { transform:translate(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform:none; }
}
@keyframes la-drill-run-bit {
  0% { stroke-dasharray:1.05 2; animation-timing-function: steps(1, end); }
  72% { stroke-dasharray:1.05 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80%, 88% { stroke-dasharray:.35 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { stroke-dasharray:1.05 2; }
}
@keyframes la-drill-wall {
  0% { opacity:0; stroke-dashoffset:.9; animation-timing-function: steps(1, end); }
  3% { opacity:1; stroke-dashoffset:.9; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 76% { opacity:1; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity:0; stroke-dashoffset:0; }
}
@keyframes la-drill-top {
  0% { opacity:0; animation-timing-function: steps(1, end); }
  76% { opacity:1; animation-timing-function: steps(1, end); }
  89%, 100% { opacity:0; }
}
@keyframes la-drill-low {
  0% { opacity:0; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  76% { opacity:1; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  89% { opacity:1; stroke-dashoffset:0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.9% { opacity:1; stroke-dashoffset:-.9; animation-timing-function: steps(1, end); }
  97% { opacity:0; stroke-dashoffset:-.9; animation-timing-function: steps(1, end); }
  100% { opacity:0; stroke-dashoffset:-.9; }
}
@keyframes la-drill-c1 {
  0% { opacity:0; transform:translate(19px, 11.6px); animation-timing-function: steps(1, end); }
  19% { opacity:1; transform:translate(19.0px, 11.6px) rotate(-0deg); animation-timing-function: linear; }
  23% { opacity:1; transform:translate(18.3px, 11.1px) rotate(-33deg); animation-timing-function: linear; }
  27% { opacity:1; transform:translate(17.5px, 11.5px) rotate(-67deg); animation-timing-function: linear; }
  31% { opacity:1; transform:translate(16.8px, 12.7px) rotate(-100deg); animation-timing-function: linear; }
  35% { opacity:1; transform:translate(16.1px, 14.8px) rotate(-133deg); animation-timing-function: linear; }
  39% { opacity:1; transform:translate(15.3px, 17.7px) rotate(-167deg); animation-timing-function: linear; }
  42.9% { opacity:1; transform:translate(14.6px, 21.5px) rotate(-200deg); animation-timing-function: steps(1, end); }
  43% { opacity:0; transform:translate(14.6px, 21.5px) rotate(-200deg); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(14.6px, 21.5px); }
}
@keyframes la-drill-c2 {
  0% { opacity:0; transform:translate(19px, 11.6px); animation-timing-function: steps(1, end); }
  29% { opacity:1; transform:translate(19.0px, 11.6px) rotate(-0deg); animation-timing-function: linear; }
  33% { opacity:1; transform:translate(18.8px, 11.1px) rotate(-27deg); animation-timing-function: linear; }
  37% { opacity:1; transform:translate(18.6px, 11.5px) rotate(-53deg); animation-timing-function: linear; }
  41% { opacity:1; transform:translate(18.4px, 12.7px) rotate(-80deg); animation-timing-function: linear; }
  45% { opacity:1; transform:translate(18.2px, 14.8px) rotate(-107deg); animation-timing-function: linear; }
  49% { opacity:1; transform:translate(18.0px, 17.7px) rotate(-133deg); animation-timing-function: linear; }
  52.9% { opacity:1; transform:translate(17.8px, 21.5px) rotate(-160deg); animation-timing-function: steps(1, end); }
  53% { opacity:0; transform:translate(17.8px, 21.5px) rotate(-160deg); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(17.8px, 21.5px); }
}
@keyframes la-drill-c3 {
  0% { opacity:0; transform:translate(19px, 11.6px); animation-timing-function: steps(1, end); }
  39% { opacity:1; transform:translate(19.0px, 11.6px) rotate(-0deg); animation-timing-function: linear; }
  43% { opacity:1; transform:translate(18.2px, 11.1px) rotate(-37deg); animation-timing-function: linear; }
  47% { opacity:1; transform:translate(17.5px, 11.5px) rotate(-73deg); animation-timing-function: linear; }
  51% { opacity:1; transform:translate(16.7px, 12.7px) rotate(-110deg); animation-timing-function: linear; }
  55% { opacity:1; transform:translate(15.9px, 14.8px) rotate(-147deg); animation-timing-function: linear; }
  59% { opacity:1; transform:translate(15.2px, 17.7px) rotate(-183deg); animation-timing-function: linear; }
  62.9% { opacity:1; transform:translate(14.4px, 21.5px) rotate(-220deg); animation-timing-function: steps(1, end); }
  63% { opacity:0; transform:translate(14.4px, 21.5px) rotate(-220deg); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(14.4px, 21.5px); }
}
@keyframes la-drill-c4 {
  0% { opacity:0; transform:translate(19px, 11.6px); animation-timing-function: steps(1, end); }
  49% { opacity:1; transform:translate(19.0px, 11.6px) rotate(-0deg); animation-timing-function: linear; }
  53% { opacity:1; transform:translate(18.8px, 11.1px) rotate(-27deg); animation-timing-function: linear; }
  57% { opacity:1; transform:translate(18.5px, 11.5px) rotate(-53deg); animation-timing-function: linear; }
  61% { opacity:1; transform:translate(18.3px, 12.7px) rotate(-80deg); animation-timing-function: linear; }
  65% { opacity:1; transform:translate(18.1px, 14.8px) rotate(-107deg); animation-timing-function: linear; }
  69% { opacity:1; transform:translate(17.8px, 17.7px) rotate(-133deg); animation-timing-function: linear; }
  72.9% { opacity:1; transform:translate(17.6px, 21.5px) rotate(-160deg); animation-timing-function: steps(1, end); }
  73% { opacity:0; transform:translate(17.6px, 21.5px) rotate(-160deg); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:translate(17.6px, 21.5px); }
}
@keyframes la-drill-bit {
  0% { opacity:0; stroke-dashoffset:0; animation-timing-function: steps(1, end); }
  16% { opacity:1; stroke-dashoffset:0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  71.9% { opacity:1; stroke-dashoffset:-15; animation-timing-function: steps(1, end); }
  72% { opacity:0; stroke-dashoffset:-15; animation-timing-function: steps(1, end); }
  100% { opacity:0; stroke-dashoffset:-15; }
}
@media (prefers-reduced-motion: reduce) { .la-drill .la-drill__body, .la-drill .la-drill__bit, .la-drill .la-drill__fx-wall, .la-drill .la-drill__fx-top, .la-drill .la-drill__fx-low, .la-drill .la-drill__fx-c1, .la-drill .la-drill__fx-c2, .la-drill .la-drill__fx-c3, .la-drill .la-drill__fx-c4, .la-drill .la-drill__fx-bit { animation: none !important; } }
`

export function DrillIcon({ size = 24, animate, className, ...props }: DrillIconProps) {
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
      className={`la-drill${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-drill__body">
        <path d="M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z" />
        <path d="M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8" />
        <path d="M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3" />
        <path className="la-drill__bit" pathLength={1} d="M18 6h4" />
        <path d="m5 10-2 8" />
        <path d="m7 18 2-8" />
      </g>
      {/* the wall, whole and then with the hole through it, and the swarf */}
      <path className="la-drill__fx-wall" pathLength={1} strokeDasharray="1 3" d="M22 2v20" />
      <path className="la-drill__fx-top" d="M22 2v.6" />
      <path className="la-drill__fx-low" pathLength={1} strokeDasharray="1 3" d="M22 9.4V22" />
      <path className="la-drill__fx-c1" fill="currentColor" strokeWidth={1} d="M-1.2-.5.6-1.1 1.2.5-.7 1.1z" />
      <path className="la-drill__fx-c2" fill="currentColor" strokeWidth={1} d="M-1.2-.5.6-1.1 1.2.5-.7 1.1z" />
      <path className="la-drill__fx-c3" fill="currentColor" strokeWidth={1} d="M-1.2-.5.6-1.1 1.2.5-.7 1.1z" />
      <path className="la-drill__fx-c4" fill="currentColor" strokeWidth={1} d="M-1.2-.5.6-1.1 1.2.5-.7 1.1z" />
      <path className="la-drill__fx-bit" strokeWidth={3.6} strokeLinecap="butt" strokeDasharray="1 2" d="M18 6h4" />
    </svg>
  )
}

export default DrillIcon
