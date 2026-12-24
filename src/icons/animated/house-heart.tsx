import { type SVGProps, useId } from 'react'

export interface HouseHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Home is where the heart is: ink runs down over the house and leaves the heart white in it from the start, so it is
// never lost; the heart beats, lub-dub, and the ink runs back up.
const css = `
.la-house-heart .la-house-heart__beat { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart .la-house-heart__fx-lit { transform-box: view-box; transform-origin: 12px 13px; }
.la-house-heart .la-house-heart__fx-lit, .la-house-heart .la-house-heart__fx-night { opacity: 0; }
.la-house-heart:hover .la-house-heart__night, .la-house-heart.la-on .la-house-heart__night { animation: la-house-heart-night 1.1s both; }
.la-house-heart:hover .la-house-heart__fx-night, .la-house-heart.la-on .la-house-heart__fx-night { animation: la-house-heart-show-night 1.1s both; }
.la-house-heart:hover .la-house-heart__fx-lit, .la-house-heart.la-on .la-house-heart__fx-lit { animation: la-house-heart-show-lit 1.1s both; }
.la-house-heart:hover .la-house-heart__beat, .la-house-heart.la-on .la-house-heart__beat { animation: la-house-heart-beat 1.1s both; }
@keyframes la-house-heart-night {
  0%, 2% { transform: translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 70% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translateY(-21px); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-house-heart-show-night {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-house-heart-show-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .1% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-house-heart-beat {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: scale(1.18); animation-timing-function: ease-in-out; }
  41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49%, 53% { transform: scale(1.24); animation-timing-function: ease-in-out; }
  69%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-house-heart .la-house-heart__night, .la-house-heart .la-house-heart__fx-night, .la-house-heart .la-house-heart__fx-lit, .la-house-heart .la-house-heart__beat { animation: none !important; } }
`

export function HouseHeartIcon({ size = 24, animate, className, ...props }: HouseHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-house-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-house-heart-house-${uid}`}>
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
        <mask id={`la-house-heart-lit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-house-heart__beat">
            <path className="la-house-heart__fx-lit" fill="#000" stroke="#000" d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
          </g>
        </mask>
        <mask id={`la-house-heart-day-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#la-house-heart-house-${uid})`}>
            <g className="la-house-heart__night">
              <path className="la-house-heart__fx-night" fill="#000" stroke="none" d="M2 1h20v21H2z" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-house-heart-day-${uid})`}>
        <path d="M8.62 13.8A2.25 2.25 0 1 1 12 10.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      </g>
      <g mask={`url(#la-house-heart-lit-${uid})`}>
        <g clipPath={`url(#la-house-heart-house-${uid})`}>
          <g className="la-house-heart__night">
            <path className="la-house-heart__fx-night" fill="currentColor" stroke="none" d="M2 1h20v21H2z" />
          </g>
        </g>
      </g>
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  )
}

export default HouseHeartIcon
