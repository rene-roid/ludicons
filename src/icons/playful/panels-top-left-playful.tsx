import { type SVGProps, useId } from 'react'

export interface PanelsTopLeftPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Window shopping: ink runs round both panels, a search bar with a lens along the top and buttons down the side; the big white button jumps from one
// to the next, and every time something else is tried on in the window: a T-shirt, a dress, a top hat; then the shop is shut and the ink runs back.
// Lens, text and buttons are cut out of the solid panels with a mask.
const css = `
.la-panels-top-left-playful .la-panels-top-left-playful__fx-top, .la-panels-top-left-playful .la-panels-top-left-playful__fx-side, .la-panels-top-left-playful .la-panels-top-left-playful__fx-type { opacity: 0; }
.la-panels-top-left-playful .la-panels-top-left-playful__fx-on { opacity: 0;  }
.la-panels-top-left-playful .la-panels-top-left-playful__fx-p1, .la-panels-top-left-playful .la-panels-top-left-playful__fx-p2, .la-panels-top-left-playful .la-panels-top-left-playful__fx-p3 { opacity: 0; transform-box: view-box; transform-origin: 15.3px 15px; }
.la-panels-top-left-playful .la-panels-top-left-playful__fx-top { transform-box: view-box; transform-origin: 3px 6px; }
.la-panels-top-left-playful .la-panels-top-left-playful__fx-side { transform-box: view-box; transform-origin: 6px 9px; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-top, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-top { animation: la-panels-top-left-playful-top 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-side, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-side { animation: la-panels-top-left-playful-side 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-type, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-type { animation: la-panels-top-left-playful-type 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-on, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-on { animation: la-panels-top-left-playful-on 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-p1, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-p1 { animation: la-panels-top-left-playful-p1 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-p2, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-p2 { animation: la-panels-top-left-playful-p2 1.43s both; }
.la-panels-top-left-playful:hover .la-panels-top-left-playful__fx-p3, .la-panels-top-left-playful.la-on .la-panels-top-left-playful__fx-p3 { animation: la-panels-top-left-playful-p3 1.43s both; }
@keyframes la-panels-top-left-playful-top {
  0% { opacity: 0; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  2.1% { opacity: 1; transform: scaleX(.01); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.89%, 88.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95.1% { opacity: 1; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  95.17%, 100% { opacity: 0; transform: scaleX(.01); }
}
@keyframes la-panels-top-left-playful-side {
  0% { opacity: 0; transform: scaleY(.01); animation-timing-function: steps(1, end); }
  6.29% { opacity: 1; transform: scaleY(.01); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.99%, 83.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88.81% { opacity: 1; transform: scaleY(.01); animation-timing-function: steps(1, end); }
  88.88%, 100% { opacity: 0; transform: scaleY(.01); }
}
@keyframes la-panels-top-left-playful-type {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  12.59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(4, end); }
  25.17%, 95.17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.24%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panels-top-left-playful-on {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13.99%, 39.86% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.45%, 60.84% { opacity: 1; transform: translateY(3px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.43%, 95.17% { opacity: 1; transform: translateY(6px); animation-timing-function: steps(1, end); }
  95.24%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panels-top-left-playful-p1 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  20.98% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.07%, 41.89% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panels-top-left-playful-p2 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  41.96% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.05%, 62.87% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  62.94%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panels-top-left-playful-p3 {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  62.94% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.03%, 85.24% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  85.31%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panels-top-left-playful .la-panels-top-left-playful__fx-top, .la-panels-top-left-playful .la-panels-top-left-playful__fx-side, .la-panels-top-left-playful .la-panels-top-left-playful__fx-type, .la-panels-top-left-playful .la-panels-top-left-playful__fx-on, .la-panels-top-left-playful .la-panels-top-left-playful__fx-p1, .la-panels-top-left-playful .la-panels-top-left-playful__fx-p2, .la-panels-top-left-playful .la-panels-top-left-playful__fx-p3 { animation: none !important; } }
`

export function PanelsTopLeftPlayfulIcon({ size = 24, animate, className, ...props }: PanelsTopLeftPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panels-top-left-playful-frame-${uid}`
  const shopId = `la-panels-top-left-playful-shop-${uid}`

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
      className={`la-panels-top-left-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={shopId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black" strokeWidth={1.3}>
            <circle cx="6.5" cy="5.7" r="1.3" />
            <path d="m7.6 6.8.9.9" />
            <path className="la-panels-top-left-playful__fx-type" pathLength={1} d="M11 6h6.8" />
          </g>
          <g fill="black" stroke="none">
            <path d="M6 10.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM6 13.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM6 16.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
            <circle className="la-panels-top-left-playful__fx-on" cx="6" cy="11.7" r="1.4" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#${frameId})`}>
        <g mask={`url(#${shopId})`}>
          <path className="la-panels-top-left-playful__fx-top" fill="currentColor" stroke="none" d="M3 3 3 9 21 9 21 3z" />
          <path className="la-panels-top-left-playful__fx-side" fill="currentColor" stroke="none" d="M3 9h6v12H3z" />
        </g>
      </g>
      <g fill="currentColor" stroke="none">
        <path className="la-panels-top-left-playful__fx-p1" d="M12.9 11.2 14 10.9a1.3 1.3 0 0 0 2.6 0l1.1.3 2 2.3-1.5 1.4-.7-.6v4.6h-4.4v-4.6l-.7.6-1.5-1.4z" />
        <path className="la-panels-top-left-playful__fx-p2" d="M13.7 11.2h1l.6 1.2.6-1.2h1l.2 3 2.1 4.6a.5.5 0 0 1-.5.7h-6.8a.5.5 0 0 1-.5-.7l2.1-4.6z" />
        <path className="la-panels-top-left-playful__fx-p3" d="M12.4 17.4h.8v-5a.8.8 0 0 1 .8-.8h2.6a.8.8 0 0 1 .8.8v5h.8a.9.9 0 0 1 0 1.8h-5.8a.9.9 0 0 1 0-1.8z" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  )
}

export default PanelsTopLeftPlayfulIcon
