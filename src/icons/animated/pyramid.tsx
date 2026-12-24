import { type SVGProps, useId } from 'react'

export interface PyramidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Built up: three solid courses of stone are set on top of one another, the base first and the capstone last. It stands solid for a
// beat, then the ink drains off from the top down.
const css = `
.la-pyramid .la-pyramid__fx-base, .la-pyramid .la-pyramid__fx-middle, .la-pyramid .la-pyramid__fx-cap { opacity: 0; }
.la-pyramid:hover .la-pyramid__fx-base, .la-pyramid.la-on .la-pyramid__fx-base { animation: la-pyramid-fx-base 1s both; }
.la-pyramid:hover .la-pyramid__fx-middle, .la-pyramid.la-on .la-pyramid__fx-middle { animation: la-pyramid-fx-middle 1s both; }
.la-pyramid:hover .la-pyramid__fx-cap, .la-pyramid.la-on .la-pyramid__fx-cap { animation: la-pyramid-fx-cap 1s both; }
.la-pyramid:hover .la-pyramid__drain, .la-pyramid.la-on .la-pyramid__drain { animation: la-pyramid-drain 1s both; }
@keyframes la-pyramid-fx-base {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  15%, 99% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-pyramid-fx-middle {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  30%, 99% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-pyramid-fx-cap {
  0% { opacity: 0; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  32% { opacity: 1; transform: translateY(-5px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  45%, 99% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-pyramid-drain {
  0% { transform: translateY(-24px); animation-timing-function: steps(1, end); }
  60% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-pyramid .la-pyramid__fx-base, .la-pyramid .la-pyramid__fx-middle, .la-pyramid .la-pyramid__fx-cap, .la-pyramid .la-pyramid__drain { animation: none !important; } }
`

export function PyramidIcon({ size = 24, animate, className, ...props }: PyramidIconProps) {
  const id = `la-pyramid-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-pyramid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-shape`}>
          <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" />
        </clipPath>
        <mask id={`${id}-drain`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-pyramid__drain" fill="#000" stroke="none" d="M0 0h24v24H0z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-drain)`}>
        <g clipPath={`url(#${id}-shape)`} fill="currentColor" stroke="none">
          <path className="la-pyramid__fx-base" d="M3.78 13.14 12 18.12 20.22 13.14 22.4 16.3 12 22.6 1.6 16.3z" />
          <path className="la-pyramid__fx-middle" d="M6.9 8.62 12 11.71 17.1 8.62 19.28 11.79 12 16.2 4.72 11.79z" />
          <path className="la-pyramid__fx-cap" d="M12 1.25 16.16 7.27 12 9.79 7.84 7.27z" />
        </g>
      </g>
      <path d="M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" />
      <path d="M12 2v20" />
    </svg>
  )
}

export default PyramidIcon
