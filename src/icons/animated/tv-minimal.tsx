import { type SVGProps, useId } from 'react'

export interface TvMinimalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Channel hopping: the set is switched on, a line across the middle opens up into a black picture, and it is zapped
// from the nature channel, a fish, to a love story, a heart, to the talent show, a star; then the picture collapses
// into a line and a dot, and is off.
const css = `
.la-tv-minimal .la-tv-minimal__fx-tube { opacity: 0; transform-box: view-box; transform-origin: 12px 10px; }
.la-tv-minimal .la-tv-minimal__fx-fish { opacity: 0; }
.la-tv-minimal .la-tv-minimal__fx-heart { opacity: 0; }
.la-tv-minimal .la-tv-minimal__fx-star { opacity: 0; }
.la-tv-minimal .la-tv-minimal__fx-heart { transform-box: view-box; transform-origin: 12px 10.6px; }
.la-tv-minimal .la-tv-minimal__fx-star { transform-box: view-box; transform-origin: 12px 10px; }
.la-tv-minimal:hover .la-tv-minimal__fx-tube, .la-tv-minimal.la-on .la-tv-minimal__fx-tube { animation: la-tv-minimal-tube 1.3s both; }
.la-tv-minimal:hover .la-tv-minimal__fx-fish, .la-tv-minimal.la-on .la-tv-minimal__fx-fish { animation: la-tv-minimal-fish-show 1.3s both, la-tv-minimal-swim 1.3s both; }
.la-tv-minimal:hover .la-tv-minimal__fx-heart, .la-tv-minimal.la-on .la-tv-minimal__fx-heart { animation: la-tv-minimal-heart-show 1.3s both, la-tv-minimal-beat 1.3s both; }
.la-tv-minimal:hover .la-tv-minimal__fx-star, .la-tv-minimal.la-on .la-tv-minimal__fx-star { animation: la-tv-minimal-star-show 1.3s both, la-tv-minimal-shine 1.3s both; }
@keyframes la-tv-minimal-tube {
  0% { opacity: 0; transform: scale(0.15, 0.14); animation-timing-function: steps(1, end); }
  2.31% { opacity: 1; transform: scale(0.15, 0.14); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  9.23% { opacity: 1; transform: scale(1, 0.14); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  16.92% { opacity: 1; transform: scale(1, 1); animation-timing-function: linear; }
  77.69% { opacity: 1; transform: scale(1, 1); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  85.38% { opacity: 1; transform: scale(1, 0.14); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  93.08% { opacity: 1; transform: scale(0.15, 0.14); animation-timing-function: linear; }
  96.15% { opacity: 1; transform: scale(0.15, 0.14); animation-timing-function: steps(1, end); }
  97.38%, 100% { opacity: 0; transform: scale(0.15, 0.14); }
}
@keyframes la-tv-minimal-fish-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.23% { opacity: 1; animation-timing-function: steps(1, end); }
  36.15%, 100% { opacity: 0; }
}
@keyframes la-tv-minimal-heart-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  39.23% { opacity: 1; animation-timing-function: steps(1, end); }
  55.38%, 100% { opacity: 0; }
}
@keyframes la-tv-minimal-star-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58.46% { opacity: 1; animation-timing-function: steps(1, end); }
  77.69%, 100% { opacity: 0; }
}
@keyframes la-tv-minimal-swim {
  0% { transform: translate(-1.5px, 0px); animation-timing-function: linear; }
  19.23% { transform: translate(-1.5px, 0px); animation-timing-function: linear; }
  36.15%, 100% { transform: translate(1.2px, 0px); }
}
@keyframes la-tv-minimal-beat {
  0% { transform: scale(0.85); animation-timing-function: linear; }
  39.23% { transform: scale(0.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.38% { transform: scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.38%, 100% { transform: scale(0.9); }
}
@keyframes la-tv-minimal-shine {
  0% { transform: rotate(-36deg); animation-timing-function: linear; }
  58.46% { transform: rotate(-36deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.85%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tv-minimal .la-tv-minimal__fx-tube, .la-tv-minimal .la-tv-minimal__fx-fish, .la-tv-minimal .la-tv-minimal__fx-heart, .la-tv-minimal .la-tv-minimal__fx-star { animation: none !important; } }
`

export function TvMinimalIcon({ size = 24, animate, className, ...props }: TvMinimalIconProps) {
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
      className={`la-tv-minimal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-tv-minimal-screen-${uid}`}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
        </clipPath>
        <mask id={`la-tv-minimal-show-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <g fill="#000" stroke="none">
            <path className="la-tv-minimal__fx-fish" fillRule="evenodd" d="M5.2 6.6 8 9.1C9.4 7.5 11.3 6.5 13.3 6.5c2.7 0 4.7 1.7 5.5 3.5-.8 1.8-2.8 3.5-5.5 3.5-2 0-3.9-1-5.3-2.6L5.2 13.4c.6-2.2.6-4.6 0-6.8zM15.1 8.3a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8z" />
            <path className="la-tv-minimal__fx-heart" d="M12 14.2C10 12.8 7.3 10.9 7.3 8.5A2.6 2.6 0 0 1 12 7.2 2.6 2.6 0 0 1 16.7 8.5C16.7 10.9 14 12.8 12 14.2z" />
            <path className="la-tv-minimal__fx-star" d="M12 5.3 13.35 8.44 16.76 8.75 14.19 11.01 14.94 14.35 12 12.6 9.06 14.35 9.81 11.01 7.24 8.75 10.65 8.44z" />
          </g>
        </mask>
      </defs>
      <path d="M7 21h10" />
      <g mask={`url(#la-tv-minimal-show-${uid})`}>
        <g clipPath={`url(#la-tv-minimal-screen-${uid})`}>
          <path className="la-tv-minimal__fx-tube" fill="currentColor" stroke="none" d="M2 3h20v14H2z" />
        </g>
      </g>
      <rect width="20" height="14" x="2" y="3" rx="2" />
    </svg>
  )
}

export default TvMinimalIcon
