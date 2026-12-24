import { type SVGProps, useId } from 'react'

export interface PanelTopPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Look it up: ink runs along the top panel and it is a search bar with a white lens; something is typed, enter, and what comes up on the page is,
// of course, a cat; it looks at you, blinks twice, and is gone again as the ink runs back.
// Lens and text are cut out of the solid panel with a mask, the cat's eyes out of the cat.
const css = `
.la-panel-top-playful .la-panel-top-playful__fx-side, .la-panel-top-playful .la-panel-top-playful__fx-type { opacity: 0; }
.la-panel-top-playful .la-panel-top-playful__fx-cat { opacity: 0; transform-box: view-box; transform-origin: 12px 19px; }
.la-panel-top-playful .la-panel-top-playful__eyes { transform-box: view-box; transform-origin: 12px 15px; }
.la-panel-top-playful .la-panel-top-playful__fx-side { transform-box: view-box; transform-origin: 3px 6px; }
.la-panel-top-playful:hover .la-panel-top-playful__fx-side, .la-panel-top-playful.la-on .la-panel-top-playful__fx-side { animation: la-panel-top-playful-side 1.4s both; }
.la-panel-top-playful:hover .la-panel-top-playful__fx-type, .la-panel-top-playful.la-on .la-panel-top-playful__fx-type { animation: la-panel-top-playful-type 1.4s both; }
.la-panel-top-playful:hover .la-panel-top-playful__knock, .la-panel-top-playful.la-on .la-panel-top-playful__knock { animation: la-panel-top-playful-knock 1.4s both; }
.la-panel-top-playful:hover .la-panel-top-playful__fx-cat, .la-panel-top-playful.la-on .la-panel-top-playful__fx-cat { animation: la-panel-top-playful-cat 1.4s both; }
.la-panel-top-playful:hover .la-panel-top-playful__eyes, .la-panel-top-playful.la-on .la-panel-top-playful__eyes { animation: la-panel-top-playful-eyes 1.4s both; }
@keyframes la-panel-top-playful-side {
  0% { opacity: 0; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleX(.01); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.57%, 85.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; transform: scaleX(.01); }
}
@keyframes la-panel-top-playful-type {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  16.43% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(5, end); }
  35.71%, 95.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.14%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-top-playful-knock {
  0%, 39.93% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.71%, 100% { transform: none; }
}
@keyframes la-panel-top-playful-cat {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 80.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.43% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-top-playful-eyes {
  0% { transform: none; animation-timing-function: steps(1, end); }
  57.14% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  62.86% { transform: none; animation-timing-function: steps(1, end); }
  70% { transform: scaleY(.12); animation-timing-function: steps(1, end); }
  75.71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-top-playful .la-panel-top-playful__fx-side, .la-panel-top-playful .la-panel-top-playful__fx-type, .la-panel-top-playful .la-panel-top-playful__knock, .la-panel-top-playful .la-panel-top-playful__fx-cat, .la-panel-top-playful .la-panel-top-playful__eyes { animation: none !important; } }
`

export function PanelTopPlayfulIcon({ size = 24, animate, className, ...props }: PanelTopPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-top-playful-frame-${uid}`
  const searchId = `la-panel-top-playful-search-${uid}`
  const faceId = `la-panel-top-playful-face-${uid}`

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
      className={`la-panel-top-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={searchId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black" strokeWidth={1.3}>
            <circle cx="6.5" cy="5.7" r="1.3" />
            <path d="m7.6 6.8.9.9" />
            <path className="la-panel-top-playful__fx-type" pathLength={1} d="M11 6h6.8" />
          </g>
        </mask>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-panel-top-playful__fx-cat" fill="black" stroke="none">
            <g className="la-panel-top-playful__eyes">
              <circle cx="10" cy="14.9" r="1.05" />
              <circle cx="14" cy="14.9" r="1.05" />
            </g>
          </g>
        </mask>
      </defs>
      <g className="la-panel-top-playful__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${searchId})`}>
            <path className="la-panel-top-playful__fx-side" fill="currentColor" stroke="none" d="M3 3 3 9 21 9 21 3z" />
          </g>
        </g>
        <g mask={`url(#${faceId})`}>
          <path className="la-panel-top-playful__fx-cat" fill="currentColor" stroke="none" d="M7.5 11.4a.6.6 0 0 1 1-.5l2.3 1.7a7 7 0 0 1 2.4 0l2.3-1.7a.6.6 0 0 1 1 .5l.2 3.8c0 2.3-2.1 3.9-4.7 3.9s-4.7-1.6-4.7-3.9z" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
      </g>
    </svg>
  )
}

export default PanelTopPlayfulIcon
