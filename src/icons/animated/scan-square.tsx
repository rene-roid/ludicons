import { type SVGProps, useId } from 'react'

export interface ScanSquareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Captured: the brackets spread, a laser line runs down the square and leaves it solid behind it, and the
// brackets snap in tight on it; then the ink runs out and they open again.
const css = `
.la-scan-square .la-scan-square__fx-laser, .la-scan-square .la-scan-square__fx-ink { opacity: 0; }
.la-scan-square .la-scan-square__tl { --x: -1; --y: -1; }
.la-scan-square .la-scan-square__tr { --x: 1; --y: -1; }
.la-scan-square .la-scan-square__br { --x: 1; --y: 1; }
.la-scan-square .la-scan-square__bl { --x: -1; --y: 1; }
.la-scan-square:hover .la-scan-square__corner, .la-scan-square.la-on .la-scan-square__corner { animation: la-scan-square-corner 1s both; }
.la-scan-square:hover .la-scan-square__fx-laser, .la-scan-square.la-on .la-scan-square__fx-laser { animation: la-scan-square-laser 1s both; }
.la-scan-square:hover .la-scan-square__level, .la-scan-square.la-on .la-scan-square__level { animation: la-scan-square-level 1s both; }
.la-scan-square:hover .la-scan-square__fx-ink, .la-scan-square.la-on .la-scan-square__fx-ink { animation: la-scan-square-ink 1s both; }
@keyframes la-scan-square-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 48% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 69% { transform: translate(calc(var(--x) * -1.7px), calc(var(--y) * -1.7px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-scan-square-laser {
  0% { opacity: 0; transform: translate(0px, -0.5px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(0px, -0.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { opacity: 1; transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  48.5% { opacity: 0; transform: translate(0px, 12.5px); }
  100% { opacity: 0; transform: translate(0px, 12.5px); }
}
@keyframes la-scan-square-level {
  0% { transform: translate(0px, -20px); animation-timing-function: steps(1, end); }
  11% { transform: translate(0px, -18.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { transform: translate(0px, -5.5px); animation-timing-function: steps(1, end); }
  69% { transform: translate(0px, 6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  94.5%, 100% { transform: none; }
}
@keyframes la-scan-square-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-square .la-scan-square__corner, .la-scan-square .la-scan-square__fx-laser, .la-scan-square .la-scan-square__level, .la-scan-square .la-scan-square__fx-ink { animation: none !important; } }
`

export function ScanSquareIcon({ size = 24, animate, className, ...props }: ScanSquareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slitId = `la-scan-square-slit-${uid}`
  const doneId = `la-scan-square-done-${uid}`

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
      className={`la-scan-square${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={slitId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-square__fx-laser" stroke="#000" strokeWidth={5} d="M4 6h16" />
        </mask>
        <clipPath id={doneId}>
          <path className="la-scan-square__level" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
      <path className="la-scan-square__corner la-scan-square__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-square__corner la-scan-square__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-square__corner la-scan-square__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-square__corner la-scan-square__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g mask={`url(#${slitId})`}>
        <rect width="8" height="8" x="8" y="8" rx="1" />
        <g clipPath={`url(#${doneId})`}>
          <path className="la-scan-square__fx-ink" fill="currentColor" d="M9 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
        </g>
      </g>
      <path className="la-scan-square__fx-laser" d="M4 6h16" />
    </svg>
  )
}

export default ScanSquareIcon
