import { type SVGProps, useId } from 'react'

export interface ZoomInPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zooming in on something: a tiny speck in the glass turns out to be a cat, closer, and closer again, until its
// two big eyes fill the lens and blink at you.
const css = `
.la-zoom-in-playful .la-zoom-in-playful__mark { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in-playful .la-zoom-in-playful__fx-cat { opacity: 0; transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in-playful .la-zoom-in-playful__eyes { transform-box: view-box; transform-origin: 11px 11px; }
.la-zoom-in-playful:hover .la-zoom-in-playful__mark, .la-zoom-in-playful.la-on .la-zoom-in-playful__mark { animation: la-zoom-in-playful-mark 1.25s both, la-zoom-in-playful-hide-mark 1.25s steps(1, end) both; }
.la-zoom-in-playful:hover .la-zoom-in-playful__fx-cat, .la-zoom-in-playful.la-on .la-zoom-in-playful__fx-cat { animation: la-zoom-in-playful-cat 1.25s both, la-zoom-in-playful-show-cat 1.25s steps(1, end) both; }
.la-zoom-in-playful:hover .la-zoom-in-playful__eyes, .la-zoom-in-playful.la-on .la-zoom-in-playful__eyes { animation: la-zoom-in-playful-eyes 1.25s both; }
@keyframes la-zoom-in-playful-mark {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.8%, 89.6% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.4%, 100% { transform: none; }
}
@keyframes la-zoom-in-playful-hide-mark {
  0% { opacity: 1; }
  8.8% { opacity: 0; }
  89.6% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-zoom-in-playful-cat {
  0%, 8.8% { transform: scale(.22); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 20% { transform: scale(.35); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.2%, 36% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 74.4% { transform: scale(2.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: scale(.25); }
}
@keyframes la-zoom-in-playful-show-cat {
  0% { opacity: 0; }
  8.8% { opacity: 1; }
  89.6% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-zoom-in-playful-eyes {
  0%, 56% { transform: none; }
  58.8%, 62% { transform: scaleY(.1); }
  64.8%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zoom-in-playful .la-zoom-in-playful__mark, .la-zoom-in-playful .la-zoom-in-playful__fx-cat, .la-zoom-in-playful .la-zoom-in-playful__eyes { animation: none !important; } }
`

export function ZoomInPlayfulIcon({ size = 24, animate, className, ...props }: ZoomInPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lensId = `la-zoom-in-playful-lens-${uid}`
  const faceId = `la-zoom-in-playful-face-${uid}`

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
      className={`la-zoom-in-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={lensId}>
          <path d="M3.6 11a7.4 7.4 0 1 0 14.8 0a7.4 7.4 0 1 0 -14.8 0z" />
        </clipPath>
        <mask id={faceId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-zoom-in-playful__eyes" stroke="none">
            <path fill="black" d="M7.3 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0zM11.7 11a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z" />
            <path fill="white" d="M8.3 11a.5 1.1 0 1 0 1 0a.5 1.1 0 1 0 -1 0zM12.7 11a.5 1.1 0 1 0 1 0a.5 1.1 0 1 0 -1 0z" />
          </g>
          <path fill="black" stroke="none" d="M10.1 13.4h1.8l-.9 1.1z" />
        </mask>
      </defs>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" x2="16.65" y1="21" y2="16.65" />
      <g clipPath={`url(#${lensId})`}>
        <g className="la-zoom-in-playful__fx-cat">
          <path className="la-zoom-in-playful__fx-cat-art" mask={`url(#${faceId})`} fill="currentColor" stroke="none" d="M5.2 11.8 4.8 6.2Q4.8 5.4 5.6 5.8L8.6 7.4Q11 6.8 13.4 7.4L16.4 5.8Q17.2 5.4 17.2 6.2L16.8 11.8C16.8 15 14.2 16.6 11 16.6S5.2 15 5.2 11.8z" />
        </g>
      </g>
      <g className="la-zoom-in-playful__mark">
        <line x1="11" x2="11" y1="8" y2="14" />
        <line x1="8" x2="14" y1="11" y2="11" />
      </g>
    </svg>
  )
}

export default ZoomInPlayfulIcon
