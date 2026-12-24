import { type SVGProps, useId } from 'react'

export interface ImagesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next photo: the picture in the front frame is swiped away to the left and the next one of the pile slides in
// after it and comes to rest in its place.
const css = `
.la-images .la-images__fx-next { opacity: 0; }
.la-images:hover .la-images__photo, .la-images.la-on .la-images__photo { animation: la-images-photo 0.9s both; }
.la-images:hover .la-images__fx-next, .la-images.la-on .la-images__fx-next { animation: la-images-photo 0.9s both, la-images-next 0.9s both; }
@keyframes la-images-photo {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.44% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  84.44% { transform: translateX(-15px); animation-timing-function: steps(1, end); }
  84.56%, 100% { transform: none; }
}
@keyframes la-images-next {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.11% { opacity: 1; animation-timing-function: steps(1, end); }
  84.56%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-images .la-images__photo, .la-images .la-images__fx-next { animation: none !important; } }
`

export function ImagesIcon({ size = 24, animate, className, ...props }: ImagesIconProps) {
  const id = `la-images-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-images${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-frame`}>
          <rect x="8" y="2" width="14" height="14" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-frame)`}>
        <g className="la-images__photo">
          <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
          <circle cx="13" cy="7" r="1" fill="currentColor" />
        </g>
        <path className="la-images__fx-next" d="m37 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L26 16" />
        <circle className="la-images__fx-next" cx="28" cy="7" r="1" fill="currentColor" />
      </g>
      <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
      <rect x="8" y="2" width="14" height="14" rx="2" />
    </svg>
  )
}

export default ImagesIcon
