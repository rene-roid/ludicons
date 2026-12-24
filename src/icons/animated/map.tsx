import { type SVGProps, useId } from 'react'

export interface MapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The map is folded shut panel by panel along its creases, then snapped wide open again (shared by map-*).
// A clip follows the edge that is being folded over.
const css = `
.la-map .la-map__fx-edge-a, .la-map .la-map__fx-edge-b { opacity: 0; }
.la-map .la-map__fx-edge-a { transform-box: view-box; transform-origin: 15px 13.264px; }
.la-map .la-map__fx-edge-b { transform-box: view-box; transform-origin: 9px 10.736px; }
.la-map:hover .la-map__lid, .la-map.la-on .la-map__lid { animation: la-map-lid 0.84s both; }
.la-map:hover .la-map__fx-edge-a, .la-map.la-on .la-map__fx-edge-a { animation: la-map-edge-a 0.84s both; }
.la-map:hover .la-map__fx-edge-b, .la-map.la-on .la-map__fx-edge-b { animation: la-map-edge-b 0.84s both; }
@keyframes la-map-lid {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.667% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.143%, 41.667% { transform: translateX(-12px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.381% { transform: translateX(-6px); animation-timing-function: linear; }
  63.095%, 100% { transform: none; }
}
@keyframes la-map-edge-a {
  0% { opacity: 0; transform: translate(6px, -2.26px) scaleY(0.86); animation-timing-function: steps(1, end); }
  0.119% { opacity: 1; transform: translate(6px, -2.26px) scaleY(0.86); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.667% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.786% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52.381% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.095% { opacity: 1; transform: translate(6px, -2.26px) scaleY(0.86); animation-timing-function: steps(1, end); }
  63.214%, 100% { opacity: 0; transform: none; }
}
@keyframes la-map-edge-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  16.667% { opacity: 1; transform: translate(6px, 2.53px) scaleY(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.143%, 41.667% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.381% { opacity: 1; transform: translate(6px, 2.53px) scaleY(1); animation-timing-function: steps(1, end); }
  52.5%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-map .la-map__lid, .la-map .la-map__fx-edge-a, .la-map .la-map__fx-edge-b { animation: none !important; } }
`

export function MapIcon({ size = 24, animate, className, ...props }: MapIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-map-fold-${uid}`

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
      className={`la-map${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={foldId}>
          <path className="la-map__lid" d="M-14-2h36v28h-36z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${foldId})`}>
        <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
        <path d="M15 5.764v15" />
      </g>
      <path d="M9 3.236v15" />
      <path className="la-map__fx-edge-a" d="M15 5.764v15" />
      <path className="la-map__fx-edge-b" d="M9 3.236v15" />
    </svg>
  )
}

export default MapIcon
