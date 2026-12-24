import type { SVGProps } from 'react'

export interface ScanSearchPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What luck: the brackets spread and the magnifier looks for something in one corner, then in the other; in the
// middle it bends closer, and there is a clover in the glass, one leaf, two leaves, three leaves, and a fourth!
// The brackets snap in on it.
const css = `
.la-scan-search-playful .la-scan-search-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-search-playful .la-scan-search-playful__lens { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-search-playful .la-scan-search-playful__fx-leaf-1 { transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-search-playful .la-scan-search-playful__fx-leaf-2 { transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-search-playful .la-scan-search-playful__fx-leaf-3 { transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-search-playful .la-scan-search-playful__fx-leaf-4 { transform-box: view-box; transform-origin: 0px 0px; }
.la-scan-search-playful .la-scan-search-playful__fx-leaf-1, .la-scan-search-playful .la-scan-search-playful__fx-leaf-2, .la-scan-search-playful .la-scan-search-playful__fx-leaf-3, .la-scan-search-playful .la-scan-search-playful__fx-leaf-4 { opacity: 0; }
.la-scan-search-playful:hover .la-scan-search-playful__frame, .la-scan-search-playful.la-on .la-scan-search-playful__frame { animation: la-scan-search-playful-frame 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__lens, .la-scan-search-playful.la-on .la-scan-search-playful__lens { animation: la-scan-search-playful-lens 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__glass, .la-scan-search-playful.la-on .la-scan-search-playful__glass { animation: la-scan-search-playful-glass 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__grip, .la-scan-search-playful.la-on .la-scan-search-playful__grip { animation: la-scan-search-playful-grip 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__fx-leaf-1, .la-scan-search-playful.la-on .la-scan-search-playful__fx-leaf-1 { animation: la-scan-search-playful-show-leaf-1 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__fx-leaf-2, .la-scan-search-playful.la-on .la-scan-search-playful__fx-leaf-2 { animation: la-scan-search-playful-show-leaf-2 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__fx-leaf-3, .la-scan-search-playful.la-on .la-scan-search-playful__fx-leaf-3 { animation: la-scan-search-playful-show-leaf-3 1.48s both; }
.la-scan-search-playful:hover .la-scan-search-playful__fx-leaf-4, .la-scan-search-playful.la-on .la-scan-search-playful__fx-leaf-4 { animation: la-scan-search-playful-show-leaf-4 1.48s both; }
@keyframes la-scan-search-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.135% { transform: scale(1.1); animation-timing-function: linear; }
  58.784% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.838% { transform: scale(0.98); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74.324%, 100% { transform: none; }
}
@keyframes la-scan-search-playful-lens {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.135% { transform: translate(-2.6px, -2.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.622% { transform: translate(2.2px, -1.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  29.054% { transform: translate(1.2px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.838% { transform: translate(-.8px, -.8px) scale(2.15); animation-timing-function: linear; }
  58.784% { transform: translate(-.8px, -.8px) scale(2.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.486% { transform: translate(-.8px, -.8px) scale(2.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.243% { transform: translate(-.8px, -.8px) scale(2.15); animation-timing-function: linear; }
  82.432% { transform: translate(-.8px, -.8px) scale(2.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.595%, 100% { transform: none; }
}
@keyframes la-scan-search-playful-glass {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  29.054% { stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.838% { stroke-width: .93px; animation-timing-function: linear; }
  82.432% { stroke-width: .93px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.595%, 100% { stroke-width: 2px; }
}
@keyframes la-scan-search-playful-grip {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: linear; }
  29.054% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.838% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.5; animation-timing-function: linear; }
  82.432% { stroke-dasharray: 1.05 2; stroke-dashoffset: -.5; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.595%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@keyframes la-scan-search-playful-show-leaf-1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  37.838% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.27% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.135% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.203%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-search-playful-show-leaf-2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  42.568% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.135% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.203%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-search-playful-show-leaf-3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  47.297% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54.73% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.135% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.203%, 100% { opacity: 0; transform: none; }
}
@keyframes la-scan-search-playful-show-leaf-4 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  58.108% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.541% { opacity: 1; transform: none; animation-timing-function: linear; }
  79.73% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.135% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  85.203%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-search-playful .la-scan-search-playful__frame, .la-scan-search-playful .la-scan-search-playful__lens, .la-scan-search-playful .la-scan-search-playful__glass, .la-scan-search-playful .la-scan-search-playful__grip, .la-scan-search-playful .la-scan-search-playful__fx-leaf-1, .la-scan-search-playful .la-scan-search-playful__fx-leaf-2, .la-scan-search-playful .la-scan-search-playful__fx-leaf-3, .la-scan-search-playful .la-scan-search-playful__fx-leaf-4 { animation: none !important; } }
`

export function ScanSearchPlayfulIcon({ size = 24, animate, className, ...props }: ScanSearchPlayfulIconProps) {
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
      className={`la-scan-search-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scan-search-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g className="la-scan-search-playful__lens">
        <g className="la-scan-search-playful__glass">
          <circle cx="12" cy="12" r="3" />
          <path className="la-scan-search-playful__grip" pathLength={1} d="m16 16-1.9-1.9" />
        </g>
      </g>
      <g transform="translate(11.2 11.2) scale(1.2)" fill="currentColor" stroke="none">
        <g transform="rotate(-45)">
          <path className="la-scan-search-playful__fx-leaf-1" d="M0-.6C-1.9-1.4-2.5-3.7-1.3-3.9-.6-4 0-3.3 0-3.3S.6-4 1.3-3.9C2.5-3.7 1.9-1.4 0-.6z" />
        </g>
        <g transform="rotate(45)">
          <path className="la-scan-search-playful__fx-leaf-2" d="M0-.6C-1.9-1.4-2.5-3.7-1.3-3.9-.6-4 0-3.3 0-3.3S.6-4 1.3-3.9C2.5-3.7 1.9-1.4 0-.6z" />
        </g>
        <g transform="rotate(-135)">
          <path className="la-scan-search-playful__fx-leaf-3" d="M0-.6C-1.9-1.4-2.5-3.7-1.3-3.9-.6-4 0-3.3 0-3.3S.6-4 1.3-3.9C2.5-3.7 1.9-1.4 0-.6z" />
        </g>
        <g transform="rotate(135)">
          <path className="la-scan-search-playful__fx-leaf-4" d="M0-.6C-1.9-1.4-2.5-3.7-1.3-3.9-.6-4 0-3.3 0-3.3S.6-4 1.3-3.9C2.5-3.7 1.9-1.4 0-.6z" />
        </g>
      </g>
    </svg>
  )
}

export default ScanSearchPlayfulIcon
