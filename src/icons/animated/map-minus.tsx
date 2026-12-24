import { type SVGProps, useId } from 'react'

export interface MapMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The map is folded shut panel by panel along its creases, then snapped wide open again; the minus is drawn in with the last panel and shoots out as
// the map opens. A clip follows the edge that is being folded over (shared by map-*).
const css = `
.la-map-minus .la-map-minus__fx-edge-a, .la-map-minus .la-map-minus__fx-edge-b { opacity: 0; }
.la-map-minus .la-map-minus__fx-edge-a { transform-box: view-box; transform-origin: 15px 9.9px; }
.la-map-minus .la-map-minus__fx-edge-b { transform-box: view-box; transform-origin: 9px 10.736px; }
.la-map-minus:hover .la-map-minus__lid, .la-map-minus.la-on .la-map-minus__lid { animation: la-map-minus-lid 0.88s both; }
.la-map-minus:hover .la-map-minus__fx-edge-a, .la-map-minus.la-on .la-map-minus__fx-edge-a { animation: la-map-minus-edge-a 0.88s both; }
.la-map-minus:hover .la-map-minus__fx-edge-b, .la-map-minus.la-on .la-map-minus__fx-edge-b { animation: la-map-minus-edge-b 0.88s both; }
.la-map-minus:hover .la-map-minus__minus, .la-map-minus.la-on .la-map-minus__minus { animation: la-map-minus-minus 0.88s both; }
@keyframes la-map-minus-lid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.909% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.682%, 39.773% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translateX(-6px); animation-timing-function: linear; }
  60.227%, 100% { transform: none; }
}
@keyframes la-map-minus-edge-a {
  0% { opacity: 0; transform: translate(6px, -0.6px) scaleY(1.1); animation-timing-function: steps(1, end); }
  0.114% { opacity: 1; transform: translate(6px, -0.6px) scaleY(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.909% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.023% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: none; animation-timing-function: linear; }
  60.227% { opacity: 1; transform: translate(6px, -0.6px) scaleY(1.1); animation-timing-function: steps(1, end); }
  60.341%, 100% { opacity: 0; transform: none; }
}
@keyframes la-map-minus-edge-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  15.909% { opacity: 1; transform: translate(6px, -0.85px) scaleY(0.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.682%, 39.773% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { opacity: 1; transform: translate(6px, -0.85px) scaleY(0.6); animation-timing-function: steps(1, end); }
  50.114%, 100% { opacity: 0; transform: none; }
}
@keyframes la-map-minus-minus {
  0% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.727% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.9; stroke-width: 2; animation-timing-function: steps(1, end); }
  22.841% { opacity: 0; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.8; stroke-width: 2; animation-timing-function: steps(1, end); }
  52.273% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: -.8; stroke-width: 3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.045% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 3.6; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.591%, 100% { opacity: 1; stroke-dasharray: 1.05 1.2; stroke-dashoffset: 0; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-map-minus .la-map-minus__lid, .la-map-minus .la-map-minus__fx-edge-a, .la-map-minus .la-map-minus__fx-edge-b, .la-map-minus .la-map-minus__minus { animation: none !important; } }
`

export function MapMinusIcon({ size = 24, animate, className, ...props }: MapMinusIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-map-minus-fold-${uid}`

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
      <defs>
        <clipPath id={foldId}>
          <path className="la-map-minus__lid" d="M-14-2h36v28h-36z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${foldId})`}>
        <path d="m11 19-1.106-.552a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619V14" />
        <path d="M15 5.764V14" />
      </g>
      <path d="M9 3.236v15" />
      <path className="la-map-minus__fx-edge-a" d="M15 5.764V14" />
      <path className="la-map-minus__fx-edge-b" d="M9 3.236v15" />
      <path className="la-map-minus__minus" pathLength={1} d="M21 18h-6" />
    </svg>
  )
}

export default MapMinusIcon
