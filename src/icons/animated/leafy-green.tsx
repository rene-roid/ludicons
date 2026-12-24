import { type SVGProps, useId } from 'react'

export interface LeafyGreenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Colour runs up the rib and into the leaf until it is solid, with the rib showing white; it stays fresh for a
// beat, then the ink runs on and out through the tip, as in leaf.
const css = `
.la-leafy-green .la-leafy-green__fx-on { opacity: 0; }
.la-leafy-green .la-leafy-green__fx-grow, .la-leafy-green .la-leafy-green__fx-leave { transform-box: view-box; transform-origin: 2px 22px; transform: scale(0); }
.la-leafy-green:hover .la-leafy-green__fx-on, .la-leafy-green.la-on .la-leafy-green__fx-on { animation: la-leafy-green-on 1s both; }
.la-leafy-green:hover .la-leafy-green__fx-grow, .la-leafy-green.la-on .la-leafy-green__fx-grow { animation: la-leafy-green-grow 1s both; }
.la-leafy-green:hover .la-leafy-green__fx-leave, .la-leafy-green.la-on .la-leafy-green__fx-leave { animation: la-leafy-green-leave 1s both; }
@keyframes la-leafy-green-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  95.5%, 100% { opacity: 0; }
}
@keyframes la-leafy-green-grow {
  0% { transform: scale(0); animation-timing-function: linear; }
  3% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-leafy-green-leave {
  0%, 59% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .5, .9); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-leafy-green .la-leafy-green__fx-on, .la-leafy-green .la-leafy-green__fx-grow, .la-leafy-green .la-leafy-green__fx-leave { animation: none !important; } }
`

export function LeafyGreenIcon({ size = 24, animate, className, ...props }: LeafyGreenIconProps) {
  const id = `la-leafy-green-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-leafy-green${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-leaf`}>
          <path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle className="la-leafy-green__fx-leave" cx="2" cy="22" r="30" fill="#000" stroke="none" />
          <path d="M2 22 17 7" stroke="#000" />
        </mask>
        <mask id={`${id}-vein`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <g className="la-leafy-green__fx-on" clipPath={`url(#${id}-leaf)`}>
            <circle className="la-leafy-green__fx-grow" cx="2" cy="22" r="30" fill="#000" stroke="none" />
            <circle className="la-leafy-green__fx-leave" cx="2" cy="22" r="30" fill="#fff" stroke="none" />
          </g>
        </mask>
      </defs>
      <path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22" />
      <g mask={`url(#${id}-vein)`}>
        <path d="M2 22 17 7" />
      </g>
      <g className="la-leafy-green__fx-on" clipPath={`url(#${id}-leaf)`}>
        <g mask={`url(#${id}-ink)`}>
          <circle className="la-leafy-green__fx-grow" cx="2" cy="22" r="30" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default LeafyGreenIcon
