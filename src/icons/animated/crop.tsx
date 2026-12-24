import { type SVGProps, useId } from 'react'

export interface CropIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cropping: the two corner brackets slide apart round a solid area, then close in and trim it down to the final
// square; it holds for a beat, and the crop clears from the middle.
const css = `
.la-crop .la-crop__fx-area { opacity: 0; }
.la-crop .la-crop__fx-area, .la-crop .la-crop__clear { transform-box: view-box; transform-origin: 12px 12px; }
.la-crop:hover .la-crop__a, .la-crop.la-on .la-crop__a { animation: la-crop-a 0.92s both; }
.la-crop:hover .la-crop__b, .la-crop.la-on .la-crop__b { animation: la-crop-b 0.92s both; }
.la-crop:hover .la-crop__fx-area, .la-crop.la-on .la-crop__fx-area { animation: la-crop-area 0.92s both; }
.la-crop:hover .la-crop__clear, .la-crop.la-on .la-crop__clear { animation: la-crop-clear 0.92s both; }
@keyframes la-crop-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33.7% { transform: translate(-3.9px, 3.9px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  54.35%, 100% { transform: none; }
}
@keyframes la-crop-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33.7% { transform: translate(3.9px, -3.9px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  54.35%, 100% { transform: none; }
}
@keyframes la-crop-area {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  4.35% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 33.7% { opacity: 1; transform: scale(1.25); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  54.35% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.65%, 100% { opacity: 0; transform: none; }
}
@keyframes la-crop-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  68.48% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.57%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-crop .la-crop__a, .la-crop .la-crop__b, .la-crop .la-crop__fx-area, .la-crop .la-crop__clear { animation: none !important; } }
`

export function CropIcon({ size = 24, animate, className, ...props }: CropIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cropId = `la-crop-crop-${uid}`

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
      className={`la-crop${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={cropId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-crop__clear" fill="#000" stroke="none" d="M6 6h12v12H6z" />
        </mask>
      </defs>
      <g mask={`url(#${cropId})`}>
        <path className="la-crop__fx-area" fill="currentColor" stroke="none" d="M6 6h12v12H6z" />
      </g>
      <path className="la-crop__a" d="M6 2v14a2 2 0 0 0 2 2h14" />
      <path className="la-crop__b" d="M18 22V8a2 2 0 0 0-2-2H2" />
    </svg>
  )
}

export default CropIcon
