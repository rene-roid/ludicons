import { type SVGProps, useId } from 'react'

export interface TvIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bad reception: a face comes on but the picture is torn into strips that jump from side to side; the aerial is
// turned one way, which makes it worse, then the other, and as it comes upright the strips snap together into a big
// smile that gives a wink, and the set is switched off.
const css = `
.la-tv .la-tv__aerial { transform-box: view-box; transform-origin: 12px 7px; }
.la-tv .la-tv__fx-face { opacity: 0; }
.la-tv .la-tv__fx-wink { opacity: 0; }
.la-tv:hover .la-tv__aerial, .la-tv.la-on .la-tv__aerial { animation: la-tv-tune 1.35s both; }
.la-tv:hover .la-tv__strip-top, .la-tv.la-on .la-tv__strip-top { animation: la-tv-strip-top 1.35s both; }
.la-tv:hover .la-tv__strip-mid, .la-tv.la-on .la-tv__strip-mid { animation: la-tv-strip-mid 1.35s both; }
.la-tv:hover .la-tv__strip-low, .la-tv.la-on .la-tv__strip-low { animation: la-tv-strip-low 1.35s both; }
.la-tv:hover .la-tv__fx-face, .la-tv.la-on .la-tv__fx-face { animation: la-tv-face-show 1.35s both; }
.la-tv:hover .la-tv__eye, .la-tv.la-on .la-tv__eye { animation: la-tv-eye 1.35s both; }
.la-tv:hover .la-tv__fx-wink, .la-tv.la-on .la-tv__fx-wink { animation: la-tv-wink-show 1.35s both; }
@keyframes la-tv-tune {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  4.44% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.04% { transform: rotate(12deg); animation-timing-function: linear; }
  24.44% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.48% { transform: rotate(-12deg); animation-timing-function: linear; }
  45.93% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56.3%, 100% { transform: none; }
}
@keyframes la-tv-strip-top {
  0% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  5.19% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  11.11% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  17.04% { transform: translate(4px, 0px); animation-timing-function: steps(1, end); }
  22.96% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  28.89% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  34.81% { transform: translate(-4px, 0px); animation-timing-function: steps(1, end); }
  40.74% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  46.67% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  54.81%, 100% { transform: none; }
}
@keyframes la-tv-strip-mid {
  0% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  5.19% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  11.11% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  17.04% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  22.96% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  28.89% { transform: translate(-4px, 0px); animation-timing-function: steps(1, end); }
  34.81% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  40.74% { transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  46.67% { transform: translate(-1px, 0px); animation-timing-function: steps(1, end); }
  54.81%, 100% { transform: none; }
}
@keyframes la-tv-strip-low {
  0% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  5.19% { transform: translate(2px, 0px); animation-timing-function: steps(1, end); }
  11.11% { transform: translate(-4px, 0px); animation-timing-function: steps(1, end); }
  17.04% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  22.96% { transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  28.89% { transform: translate(4px, 0px); animation-timing-function: steps(1, end); }
  34.81% { transform: translate(-3px, 0px); animation-timing-function: steps(1, end); }
  40.74% { transform: translate(3px, 0px); animation-timing-function: steps(1, end); }
  46.67% { transform: translate(1px, 0px); animation-timing-function: steps(1, end); }
  54.81%, 100% { transform: none; }
}
@keyframes la-tv-face-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.19% { opacity: 1; animation-timing-function: steps(1, end); }
  91.11%, 100% { opacity: 0; }
}
@keyframes la-tv-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  66.67% { opacity: 0; animation-timing-function: steps(1, end); }
  76.3%, 100% { opacity: 1; }
}
@keyframes la-tv-wink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; animation-timing-function: steps(1, end); }
  76.3%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tv .la-tv__aerial, .la-tv .la-tv__strip-top, .la-tv .la-tv__strip-mid, .la-tv .la-tv__strip-low, .la-tv .la-tv__fx-face, .la-tv .la-tv__eye, .la-tv .la-tv__fx-wink { animation: none !important; } }
`

export function TvIcon({ size = 24, animate, className, ...props }: TvIconProps) {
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
      className={`la-tv${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tv-screen-${uid}`}>
          <path d="M3 8h18v13H3z" />
        </clipPath>
        <clipPath id={`la-tv-top-${uid}`}>
          <path d="M-9 8h42v4.2H-9z" />
        </clipPath>
        <clipPath id={`la-tv-mid-${uid}`}>
          <path d="M-9 12.1h42v4.2H-9z" />
        </clipPath>
        <clipPath id={`la-tv-low-${uid}`}>
          <path d="M-9 16.2h42v4.8H-9z" />
        </clipPath>
        <mask id={`la-tv-smile-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" strokeWidth="1.4" d="M8.9 16q3.1 3.2 6.2 0" />
          <path stroke="#000" strokeWidth="1.7" d="M10 12.4v.9" />
          <path className="la-tv__eye" stroke="#000" strokeWidth="1.7" d="M14 12.4v.9" />
          <path className="la-tv__fx-wink" stroke="#000" strokeWidth="1.5" d="M13.2 13.1h1.9" />
        </mask>
      </defs>
      <path className="la-tv__aerial" d="m17 2-5 5-5-5" />
      <g clipPath={`url(#la-tv-screen-${uid})`}>
          <g className="la-tv__strip-top">
            <g clipPath={`url(#la-tv-top-${uid})`}>
              <circle className="la-tv__fx-face" mask={`url(#la-tv-smile-${uid})`} cx="12" cy="14.5" r="5.6" fill="currentColor" stroke="none" />
            </g>
          </g>
          <g className="la-tv__strip-mid">
            <g clipPath={`url(#la-tv-mid-${uid})`}>
              <circle className="la-tv__fx-face" mask={`url(#la-tv-smile-${uid})`} cx="12" cy="14.5" r="5.6" fill="currentColor" stroke="none" />
            </g>
          </g>
          <g className="la-tv__strip-low">
            <g clipPath={`url(#la-tv-low-${uid})`}>
              <circle className="la-tv__fx-face" mask={`url(#la-tv-smile-${uid})`} cx="12" cy="14.5" r="5.6" fill="currentColor" stroke="none" />
            </g>
          </g>
      </g>
      <rect width="20" height="15" x="2" y="7" rx="2" />
    </svg>
  )
}

export default TvIcon
