import { type SVGProps, useId } from 'react'

export interface PictureInPictureIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Popped out: the arrow draws back, then darts the way it points and knocks the small window into its corner; the window fills up
// solid, playing on its own, and opens again as the arrow goes home.
const css = `
.la-picture-in-picture .la-picture-in-picture__fx-live { opacity: 0; }
.la-picture-in-picture .la-picture-in-picture__hole { transform-box: view-box; transform-origin: 17px 17.5px; }
.la-picture-in-picture:hover .la-picture-in-picture__arrow, .la-picture-in-picture.la-on .la-picture-in-picture__arrow { animation: la-picture-in-picture-arrow 0.95s both; }
.la-picture-in-picture:hover .la-picture-in-picture__window, .la-picture-in-picture.la-on .la-picture-in-picture__window { animation: la-picture-in-picture-window 0.95s both; }
.la-picture-in-picture:hover .la-picture-in-picture__fx-live, .la-picture-in-picture.la-on .la-picture-in-picture__fx-live { animation: la-picture-in-picture-fx-live 0.95s both; }
.la-picture-in-picture:hover .la-picture-in-picture__hole, .la-picture-in-picture.la-on .la-picture-in-picture__hole { animation: la-picture-in-picture-hole 0.95s both; }
@keyframes la-picture-in-picture-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.11% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  37.89%, 50.53% { transform: translate(2px, 2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.53%, 100% { transform: none; }
}
@keyframes la-picture-in-picture-window {
  0% { transform: none; animation-timing-function: steps(1, end); }
  31.58% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  46.32%, 58.95% { transform: translate(.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.84%, 100% { transform: none; }
}
@keyframes la-picture-in-picture-fx-live {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 0; }
}
@keyframes la-picture-in-picture-hole {
  0% { transform: none; animation-timing-function: steps(1, end); }
  30.53% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.42%, 61.05% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-picture-in-picture .la-picture-in-picture__arrow, .la-picture-in-picture .la-picture-in-picture__window, .la-picture-in-picture .la-picture-in-picture__fx-live, .la-picture-in-picture .la-picture-in-picture__hole { animation: none !important; } }
`

export function PictureInPictureIcon({ size = 24, animate, className, ...props }: PictureInPictureIconProps) {
  const id = `la-picture-in-picture-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-picture-in-picture__hole" x="12" y="14" width="10" height="7" rx="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-picture-in-picture__arrow">
        <path d="M2 10h6V4" />
        <path d="m2 4 6 6" />
      </g>
      <path d="M21 10V7a2 2 0 0 0-2-2h-7" />
      <path d="M3 14v2a2 2 0 0 0 2 2h3" />
      <g className="la-picture-in-picture__window">
        <g mask={`url(#${id}-ink)`}>
          <rect className="la-picture-in-picture__fx-live" x="12" y="14" width="10" height="7" rx="1" fill="currentColor" stroke="none" />
        </g>
        <rect x="12" y="14" width="10" height="7" rx="1" />
      </g>
    </svg>
  )
}

export default PictureInPictureIcon
