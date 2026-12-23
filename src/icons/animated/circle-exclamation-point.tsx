import { useId, type SVGProps } from 'react'

export interface CircleExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A lit fuse: a spark burns the stem down to the dot, which goes off with a bang that fills the whole circle, the mark
// left in paper; then the blast clears from the middle outwards.
const css = `
.la-circle-exclamation-point .la-circle-exclamation-point__fx-bang { opacity: 0; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-star { opacity: 0; transform-box: view-box; transform-origin: 12px 7.5px; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-bang { transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-exclamation-point .la-circle-exclamation-point__fx-clear { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__stem, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__stem { animation: la-circle-exclamation-point-burn 1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__dot, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__dot { animation: la-circle-exclamation-point-hide 1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__spark, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__spark { animation: la-circle-exclamation-point-fuse 1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-star, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-star { animation: la-circle-exclamation-point-sizzle 1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-bang, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-bang { animation: la-circle-exclamation-point-bang 1s both; }
.la-circle-exclamation-point:hover .la-circle-exclamation-point__fx-clear, .la-circle-exclamation-point.la-on .la-circle-exclamation-point__fx-clear { animation: la-circle-exclamation-point-clear 1s both; }
@keyframes la-circle-exclamation-point-burn {
  0%, 6% { opacity: 1; stroke-dasharray: 4.1 9; stroke-dashoffset: 0; animation-timing-function: linear; }
  36% { opacity: 1; stroke-dasharray: 4.1 9; stroke-dashoffset: -3.9; animation-timing-function: steps(1, end); }
  37% { opacity: 0; stroke-dasharray: 4.1 9; stroke-dashoffset: -3.9; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 1; stroke-dasharray: 4.1 9; stroke-dashoffset: 0; }
}
@keyframes la-circle-exclamation-point-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  68%, 100% { opacity: 1; }
}
@keyframes la-circle-exclamation-point-fuse {
  0%, 6% { transform: none; animation-timing-function: linear; }
  36% { transform: translateY(4.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44% { transform: translateY(8.5px); animation-timing-function: steps(1, end); }
  45%, 100% { transform: none; }
}
@keyframes la-circle-exclamation-point-sizzle {
  0%, 5.9% { opacity: 0; transform: scale(.4) rotate(0deg); animation-timing-function: steps(1, end); }
  6% { opacity: 1; transform: scale(.4) rotate(0deg); animation-timing-function: ease-out; }
  12% { opacity: 1; transform: scale(1.1) rotate(45deg); animation-timing-function: ease-in-out; }
  20% { opacity: 1; transform: scale(.75) rotate(90deg); animation-timing-function: ease-in-out; }
  28% { opacity: 1; transform: scale(1.15) rotate(135deg); animation-timing-function: ease-in-out; }
  36% { opacity: 1; transform: scale(.75) rotate(180deg); animation-timing-function: ease-in-out; }
  44% { opacity: 1; transform: scale(1.2) rotate(225deg); animation-timing-function: steps(1, end); }
  45%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-exclamation-point-bang {
  0%, 43.9% { opacity: 0; transform: translateY(2px) scale(.35); animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: translateY(2px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; transform: none; }
}
@keyframes la-circle-exclamation-point-clear {
  0%, 67.9% { opacity: 0; transform: scale(.6); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-exclamation-point .la-circle-exclamation-point__stem, .la-circle-exclamation-point .la-circle-exclamation-point__dot, .la-circle-exclamation-point .la-circle-exclamation-point__spark, .la-circle-exclamation-point .la-circle-exclamation-point__fx-star, .la-circle-exclamation-point .la-circle-exclamation-point__fx-bang, .la-circle-exclamation-point .la-circle-exclamation-point__fx-clear { animation: none !important; } }
`

export function CircleExclamationPointIcon({ size = 24, animate, className, ...props }: CircleExclamationPointIconProps) {
  const id = `la-circle-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-circle-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" d="M12 8v4M12 16h.01" />
          <circle className="la-circle-exclamation-point__fx-clear" cx="12" cy="12" r="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="10" />
      <line className="la-circle-exclamation-point__stem" x1="12" x2="12" y1="8" y2="12" />
      <line className="la-circle-exclamation-point__dot" x1="12" x2="12.01" y1="16" y2="16" />
      <g className="la-circle-exclamation-point__spark">
        <path className="la-circle-exclamation-point__fx-star" strokeWidth={1} fill="currentColor" d="m12 4.3.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z" />
      </g>
      <g mask={`url(#${id}-mark)`}>
        <circle className="la-circle-exclamation-point__fx-bang" cx="12" cy="12" r="10" fill="currentColor" />
      </g>
    </svg>
  )
}

export default CircleExclamationPointIcon
