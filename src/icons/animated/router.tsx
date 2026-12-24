import { type SVGProps, useId } from 'react'

export interface RouterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Sending: the waves are drawn into the aerial while data floods the box from left to right; then it all goes out through the
// aerial, wave after wave, until the box is empty and both waves are back in place. The lights are cut out of the flood by a mask.
// The waves scale from the tip of the aerial, and their stroke width is counter-scaled so the line keeps its weight.
const css = `
.la-router .la-router__fx-flood, .la-router .la-router__fx-dry { opacity: 0; }
.la-router .la-router__inner, .la-router .la-router__outer { transform-box: view-box; transform-origin: 15px 10px; }
.la-router:hover .la-router__outer, .la-router.la-on .la-router__outer { animation: la-router-outer 0.78s both; }
.la-router:hover .la-router__inner, .la-router.la-on .la-router__inner { animation: la-router-inner 0.78s both; }
.la-router:hover .la-router__fx-flood, .la-router.la-on .la-router__fx-flood { animation: la-router-flood 0.78s both; }
.la-router:hover .la-router__fx-dry, .la-router.la-on .la-router__fx-dry { animation: la-router-dry 0.78s both; }
@keyframes la-router-outer {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  15.38% { opacity: 1; transform: scale(.6); stroke-width: 3.33px; animation-timing-function: linear; }
  24.36% { opacity: 1; transform: scale(.33); stroke-width: 6px; animation-timing-function: steps(1, end); }
  25% { opacity: 0; transform: scale(.33); stroke-width: 6px; animation-timing-function: steps(1, end); }
  35.9% { opacity: 1; transform: scale(.33); stroke-width: 6px; animation-timing-function: linear; }
  46.15% { opacity: 1; transform: scale(.6); stroke-width: 3.33px; animation-timing-function: cubic-bezier(.3, .5, .5, 1); }
  71.79%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-router-inner {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  14.1% { opacity: 1; transform: scale(.65); stroke-width: 3.08px; animation-timing-function: steps(1, end); }
  14.74% { opacity: 0; transform: scale(.65); stroke-width: 3.08px; animation-timing-function: steps(1, end); }
  58.97% { opacity: 1; transform: scale(.65); stroke-width: 3.08px; animation-timing-function: cubic-bezier(.3, .3, .5, 1); }
  87.18%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-router-flood {
  0% { opacity: 0; transform: translateX(-22px); animation-timing-function: steps(1, end); }
  1.28% { opacity: 1; transform: translateX(-22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.21%, 35.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.05% { opacity: 1; transform: translateX(22px); animation-timing-function: steps(1, end); }
  82.69%, 100% { opacity: 0; transform: translateX(22px); }
}
@keyframes la-router-dry {
  0% { opacity: 0; transform: translateX(-22px); animation-timing-function: steps(1, end); }
  1.28% { opacity: 1; transform: translateX(-22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.21%, 35.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82.05% { opacity: 1; transform: translateX(22px); animation-timing-function: steps(1, end); }
  82.69%, 100% { opacity: 0; transform: translateX(22px); }
}
@media (prefers-reduced-motion: reduce) { .la-router .la-router__outer, .la-router .la-router__inner, .la-router .la-router__fx-flood, .la-router .la-router__fx-dry { animation: none !important; } }
`

export function RouterIcon({ size = 24, animate, className, ...props }: RouterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dryId = `la-router-dry-${uid}`
  const boxId = `la-router-box-${uid}`
  const lightsId = `la-router-lights-${uid}`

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
        <clipPath id={boxId}>
          <rect x="1" y="13" width="22" height="10" rx="3" />
        </clipPath>
        <mask id={lightsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={2.6} d="M6.01 18H6M10.01 18H10" />
        </mask>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-router__fx-dry" fill="#000" stroke="none" d="M1 13h22v10H1z" />
        </mask>
      </defs>
      <rect width="20" height="8" x="2" y="14" rx="2" />
      <g mask={`url(#${dryId})`}>
        <path d="M6.01 18H6" />
        <path d="M10.01 18H10" />
      </g>
      <path d="M15 10v4" />
      <path className="la-router__inner" d="M17.84 7.17a4 4 0 0 0-5.66 0" />
      <path className="la-router__outer" d="M20.66 4.34a8 8 0 0 0-11.31 0" />
      <g clipPath={`url(#${boxId})`}>
        <g mask={`url(#${lightsId})`}>
          <path className="la-router__fx-flood" fill="currentColor" stroke="none" d="M1 13h22v10H1z" />
        </g>
      </g>
    </svg>
  )
}

export default RouterIcon
