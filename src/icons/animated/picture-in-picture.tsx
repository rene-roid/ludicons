import type { SVGProps } from 'react'

export interface PictureInPictureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Popped out: the arrow draws back, then darts the way it points into the small window and knocks it out of the big
// screen, past its corner; it lights up solid, playing out there on its own, and is drawn back. Leaving the frame is the point.
const css = `
.la-picture-in-picture { overflow: visible; }
.la-picture-in-picture .la-picture-in-picture__fx-live { opacity: 0; }
.la-picture-in-picture:hover .la-picture-in-picture__arrow, .la-picture-in-picture.la-on .la-picture-in-picture__arrow { animation: la-picture-in-picture-dart 1.05s both; }
.la-picture-in-picture:hover .la-picture-in-picture__window, .la-picture-in-picture.la-on .la-picture-in-picture__window { animation: la-picture-in-picture-pop 1.05s both; }
.la-picture-in-picture:hover .la-picture-in-picture__fx-live, .la-picture-in-picture.la-on .la-picture-in-picture__fx-live { animation: la-picture-in-picture-live 1.05s steps(1, end) both; }
@keyframes la-picture-in-picture-dart {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 26% { transform: translate(-2px, -2px); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  38%, 52% { transform: translate(2.5px, 2.5px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-picture-in-picture-live {
  0% { opacity: 0; }
  39% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-picture-in-picture-pop {
  0%, 37% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 62% { transform: translate(5px, 4.5px); animation-timing-function: ease-in-out; }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-picture-in-picture .la-picture-in-picture__arrow, .la-picture-in-picture .la-picture-in-picture__window, .la-picture-in-picture .la-picture-in-picture__fx-live { animation: none !important; } }
`

export function PictureInPictureIcon({ size = 24, animate, className, ...props }: PictureInPictureIconProps) {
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
      className={`la-picture-in-picture${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-picture-in-picture__arrow">
        <path d="M2 10h6V4" />
        <path d="m2 4 6 6" />
      </g>
      <path d="M21 10V7a2 2 0 0 0-2-2h-7" />
      <path d="M3 14v2a2 2 0 0 0 2 2h3" />
      <g className="la-picture-in-picture__window">
        <rect className="la-picture-in-picture__fx-live" x="12" y="14" width="10" height="7" rx="1" fill="currentColor" stroke="none" />
        <rect x="12" y="14" width="10" height="7" rx="1" />
      </g>
    </svg>
  )
}

export default PictureInPictureIcon
