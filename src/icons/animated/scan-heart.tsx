import { type SVGProps, useId } from 'react'

export interface ScanHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the brackets spread, a laser line runs down the heart and leaves it solid behind it, the brackets
// snap in, and the heart gives one strong beat; then the ink runs out and they open again.
const css = `
.la-scan-heart .la-scan-heart__fx-laser, .la-scan-heart .la-scan-heart__fx-ink { opacity: 0; }
.la-scan-heart .la-scan-heart__tl { --x: -1; --y: -1; }
.la-scan-heart .la-scan-heart__tr { --x: 1; --y: -1; }
.la-scan-heart .la-scan-heart__br { --x: 1; --y: 1; }
.la-scan-heart .la-scan-heart__bl { --x: -1; --y: 1; }
.la-scan-heart .la-scan-heart__thing, .la-scan-heart .la-scan-heart__beat { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-scan-heart:hover .la-scan-heart__corner, .la-scan-heart.la-on .la-scan-heart__corner { animation: la-scan-heart-corner 1s both; }
.la-scan-heart:hover .la-scan-heart__beat, .la-scan-heart.la-on .la-scan-heart__beat { animation: la-scan-heart-thing 1s both; }
.la-scan-heart:hover .la-scan-heart__fx-laser, .la-scan-heart.la-on .la-scan-heart__fx-laser { animation: la-scan-heart-laser 1s both; }
.la-scan-heart:hover .la-scan-heart__level, .la-scan-heart.la-on .la-scan-heart__level { animation: la-scan-heart-level 1s both; }
.la-scan-heart:hover .la-scan-heart__fx-ink, .la-scan-heart.la-on .la-scan-heart__fx-ink { animation: la-scan-heart-ink 1s both; }
.la-scan-heart:hover .la-scan-heart__thing, .la-scan-heart.la-on .la-scan-heart__thing { animation: la-scan-heart-thing 1s both; }
@keyframes la-scan-heart-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 48% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 69% { transform: translate(calc(var(--x) * -0.9px), calc(var(--y) * -0.9px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-scan-heart-thing {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: scale(1.14); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-scan-heart-laser {
  0% { opacity: 0; transform: translate(0px, -0.5px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(0px, -0.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { opacity: 1; transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  48.5% { opacity: 0; transform: translate(0px, 12.5px); }
  100% { opacity: 0; transform: translate(0px, 12.5px); }
}
@keyframes la-scan-heart-level {
  0% { transform: translate(0px, -20px); animation-timing-function: steps(1, end); }
  11% { transform: translate(0px, -18.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { transform: translate(0px, -5.5px); animation-timing-function: steps(1, end); }
  69% { transform: translate(0px, 6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  94.5%, 100% { transform: none; }
}
@keyframes la-scan-heart-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-heart .la-scan-heart__corner, .la-scan-heart .la-scan-heart__beat, .la-scan-heart .la-scan-heart__fx-laser, .la-scan-heart .la-scan-heart__level, .la-scan-heart .la-scan-heart__fx-ink, .la-scan-heart .la-scan-heart__thing { animation: none !important; } }
`

export function ScanHeartIcon({ size = 24, animate, className, ...props }: ScanHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slitId = `la-scan-heart-slit-${uid}`
  const doneId = `la-scan-heart-done-${uid}`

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
      className={`la-scan-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={slitId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-heart__fx-laser" stroke="#000" strokeWidth={5} d="M4 6h16" />
        </mask>
        <clipPath id={doneId}>
          <path className="la-scan-heart__level" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
      <path className="la-scan-heart__corner la-scan-heart__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-heart__corner la-scan-heart__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-heart__corner la-scan-heart__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-heart__corner la-scan-heart__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g mask={`url(#${slitId})`}>
        <path className="la-scan-heart__thing" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
        <g clipPath={`url(#${doneId})`}>
          <g className="la-scan-heart__beat">
            <path className="la-scan-heart__fx-ink" fill="currentColor" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 4.172 4.306l-3.447 3.62a1 1 0 0 1-1.449 0z" />
          </g>
        </g>
      </g>
      <path className="la-scan-heart__fx-laser" d="M4 6h16" />
    </svg>
  )
}

export default ScanHeartIcon
