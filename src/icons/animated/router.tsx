import { type SVGProps, useId } from 'react'

export interface RouterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It really sends: the waves are drawn into the aerial while the data floods the box from left to right, both lights white on
// black; then all of it goes out through the aerial, wave after wave after wave, until the box is empty and the last two are in their place.
// The lights are cut out of the flood by a mask; the waves are arcs that grow round the tip of the aerial.
const css = `
.la-router .la-router__fx-wave, .la-router .la-router__fx-flood, .la-router .la-router__fx-dry { opacity: 0; }
.la-router:hover .la-router__outer, .la-router.la-on .la-router__outer { animation: la-router-outer 1.06s both; }
.la-router:hover .la-router__inner, .la-router.la-on .la-router__inner { animation: la-router-inner 1.06s both; }
.la-router:hover .la-router__fx-wave, .la-router.la-on .la-router__fx-wave { animation: la-router-wave 1.06s both; }
.la-router:hover .la-router__fx-flood, .la-router.la-on .la-router__fx-flood { animation: la-router-flood 1.06s both; }
.la-router:hover .la-router__fx-dry, .la-router.la-on .la-router__fx-dry { animation: la-router-flood 1.06s both; }
@keyframes la-router-outer {
  0%, 1.89% { opacity: 1; d: path("M20.66 4.34A8 8 0 0 0 9.34 4.34"); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  21.7% { opacity: 1; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: steps(1, end); }
  21.79% { opacity: 0; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: steps(1, end); }
  50% { opacity: 1; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: linear; }
  60.38% { opacity: 1; d: path("M18.54 6.46A5 5 0 0 0 11.46 6.46"); animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  81.13%, 100% { opacity: 1; d: path("M20.66 4.34A8 8 0 0 0 9.34 4.34"); }
}
@keyframes la-router-inner {
  0%, 1.89% { opacity: 1; d: path("M17.83 7.17A4 4 0 0 0 12.17 7.17"); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  14.15% { opacity: 1; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: steps(1, end); }
  14.25% { opacity: 0; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: steps(1, end); }
  67.92% { opacity: 1; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  84.91%, 100% { opacity: 1; d: path("M17.83 7.17A4 4 0 0 0 12.17 7.17"); }
}
@keyframes la-router-wave {
  0% { opacity: 0; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: steps(1, end); }
  32.08% { opacity: 1; d: path("M16.84 8.16A2.6 2.6 0 0 0 13.16 8.16"); animation-timing-function: linear; }
  60.38% { opacity: 1; d: path("M21.22 3.78A8.8 8.8 0 0 0 8.78 3.78"); animation-timing-function: steps(1, end); }
  60.47%, 100% { opacity: 0; d: path("M21.22 3.78A8.8 8.8 0 0 0 8.78 3.78"); }
}
@keyframes la-router-flood {
  0% { opacity: 0; x: 1px; width: 0px; animation-timing-function: steps(1, end); }
  2.83% { opacity: 1; x: 1px; width: 0px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.42%, 32.08% { opacity: 1; x: 1px; width: 22px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.7% { opacity: 1; x: 23px; width: 0px; animation-timing-function: steps(1, end); }
  71.79%, 100% { opacity: 0; x: 23px; width: 0px; }
}
@media (prefers-reduced-motion: reduce) { .la-router .la-router__outer, .la-router .la-router__inner, .la-router .la-router__fx-wave, .la-router .la-router__fx-flood, .la-router .la-router__fx-dry { animation: none !important; } }
`

export function RouterIcon({ size = 24, animate, className, ...props }: RouterIconProps) {
  const id = `la-router-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-router${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-box`}><rect x="1" y="13" width="22" height="10" rx="3" /></clipPath>
        <mask id={`${id}-lights`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <path stroke="#000" strokeWidth={2.6} d="M6.01 18H6M10.01 18H10" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <rect className="la-router__fx-dry" x="1" y="13" width="22" height="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M6.01 18H6" />
        <path d="M10.01 18H10" />
      </g>
      <path d="M15 10v4" />
      <path className="la-router__inner" d="M17.84 7.17a4 4 0 0 0-5.66 0" />
      <path className="la-router__outer" d="M20.66 4.34a8 8 0 0 0-11.31 0" />
      <path className="la-router__fx-wave" d="M17.84 7.17a4 4 0 0 0-5.66 0" />
      <g clipPath={`url(#${id}-box)`}>
        <g mask={`url(#${id}-lights)`}>
          <rect className="la-router__fx-flood" x="1" y="13" width="22" height="10" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default RouterIcon
