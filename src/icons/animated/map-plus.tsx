import { type SVGProps, useId } from 'react'

export interface MapPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The map is folded shut panel by panel along its creases, then snapped wide open again; the plus is drawn in with the last panel, and as the map opens
// its bar shoots out and its upright springs from it both ways. A clip follows the edge that is being folded over (shared by map-*).
const css = `
.la-map-plus .la-map-plus__fx-edge-a, .la-map-plus .la-map-plus__fx-edge-b { opacity: 0; }
.la-map-plus .la-map-plus__fx-edge-a { transform-box: view-box; transform-origin: 15px 8.9px; }
.la-map-plus .la-map-plus__fx-edge-b { transform-box: view-box; transform-origin: 9px 10.736px; }
.la-map-plus .la-map-plus__up { transform-box: view-box; transform-origin: 18px 18px; }
.la-map-plus:hover .la-map-plus__lid, .la-map-plus.la-on .la-map-plus__lid { animation: la-map-plus-lid 0.9s both; }
.la-map-plus:hover .la-map-plus__fx-edge-a, .la-map-plus.la-on .la-map-plus__fx-edge-a { animation: la-map-plus-edge-a 0.9s both; }
.la-map-plus:hover .la-map-plus__fx-edge-b, .la-map-plus.la-on .la-map-plus__fx-edge-b { animation: la-map-plus-edge-b 0.9s both; }
.la-map-plus:hover .la-map-plus__bar, .la-map-plus.la-on .la-map-plus__bar { animation: la-map-plus-bar 0.9s both; }
.la-map-plus:hover .la-map-plus__up, .la-map-plus.la-on .la-map-plus__up { animation: la-map-plus-up 0.9s both; }
@keyframes la-map-plus-lid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.556% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 38.889% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.889% { transform: translateX(-6px); animation-timing-function: linear; }
  58.889%, 100% { transform: none; }
}
@keyframes la-map-plus-edge-a {
  0% { opacity: 0; transform: translate(6px, -0.57px) scaleY(1.2); animation-timing-function: steps(1, end); }
  0.111% { opacity: 1; transform: translate(6px, -0.57px) scaleY(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.556% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  15.667% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  48.889% { opacity: 1; transform: none; animation-timing-function: linear; }
  58.889% { opacity: 1; transform: translate(6px, -0.57px) scaleY(1.2); animation-timing-function: steps(1, end); }
  59%, 100% { opacity: 0; transform: none; }
}
@keyframes la-map-plus-edge-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.556% { opacity: 1; transform: translate(6px, -1.85px) scaleY(0.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30%, 38.889% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48.889% { opacity: 1; transform: translate(6px, -1.85px) scaleY(0.5); animation-timing-function: steps(1, end); }
  49%, 100% { opacity: 0; transform: none; }
}
@keyframes la-map-plus-bar {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.222% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.9; stroke-width: 2; animation-timing-function: steps(1, end); }
  22.333% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.8; stroke-width: 2; animation-timing-function: steps(1, end); }
  51.111% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.8; stroke-width: 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.556% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.444%, 100% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@keyframes la-map-plus-up {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.222% { opacity: 1; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  12.333% { opacity: 0; transform: scaleY(.1); animation-timing-function: steps(1, end); }
  62.222% { opacity: 1; transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.667%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map-plus .la-map-plus__lid, .la-map-plus .la-map-plus__fx-edge-a, .la-map-plus .la-map-plus__fx-edge-b, .la-map-plus .la-map-plus__bar, .la-map-plus .la-map-plus__up { animation: none !important; } }
`

export function MapPlusIcon({ size = 24, animate, className, ...props }: MapPlusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-map-plus-fold-${uid}`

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
      <defs>
        <clipPath id={foldId}>
          <path className="la-map-plus__lid" d="M-14-2h36v28h-36z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${foldId})`}>
        <path d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V12" />
        <path d="M15 5.764V12" />
      </g>
      <path d="M9 3.236v15" />
      <path className="la-map-plus__fx-edge-a" d="M15 5.764V12" />
      <path className="la-map-plus__fx-edge-b" d="M9 3.236v15" />
      <path className="la-map-plus__up" d="M18 15v6" />
      <path className="la-map-plus__bar" pathLength={1} d="M21 18h-6" />
    </svg>
  )
}

export default MapPlusIcon
