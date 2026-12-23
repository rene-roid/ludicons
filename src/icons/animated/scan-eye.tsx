import type { SVGProps } from 'react'

export interface ScanEyeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Iris scan: the brackets spread, the eye looks left, looks right, looks straight ahead, the brackets lock on,
// and the eye blinks at the flash.
const css = `
.la-scan-eye .la-scan-eye__tl { --x: -1; --y: -1; }
.la-scan-eye .la-scan-eye__tr { --x: 1; --y: -1; }
.la-scan-eye .la-scan-eye__br { --x: 1; --y: 1; }
.la-scan-eye .la-scan-eye__bl { --x: -1; --y: 1; }
.la-scan-eye .la-scan-eye__fx-half, .la-scan-eye__fx-shut { opacity: 0; }
.la-scan-eye:hover .la-scan-eye__corner, .la-scan-eye.la-on .la-scan-eye__corner { animation: la-scan-eye-lock 1.1s both; }
.la-scan-eye:hover .la-scan-eye__pupil, .la-scan-eye.la-on .la-scan-eye__pupil { animation: la-scan-eye-look 1.1s both; }
.la-scan-eye:hover .la-scan-eye__eye, .la-scan-eye.la-on .la-scan-eye__eye { animation: la-scan-eye-open 1.1s both; }
.la-scan-eye:hover .la-scan-eye__fx-half, .la-scan-eye.la-on .la-scan-eye__fx-half { animation: la-scan-eye-half 1.1s both; }
.la-scan-eye:hover .la-scan-eye__fx-shut, .la-scan-eye.la-on .la-scan-eye__fx-shut { animation: la-scan-eye-shut 1.1s both; }
@keyframes la-scan-eye-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-eye-look {
  0% { transform: none; animation-timing-function: ease-in-out; }
  14%, 23% { transform: translateX(-3.2px); animation-timing-function: ease-in-out; }
  36%, 45% { transform: translateX(3.2px); animation-timing-function: ease-in-out; }
  54%, 100% { transform: none; }
}
@keyframes la-scan-eye-open {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 1; }
}
@keyframes la-scan-eye-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  65% { opacity: 0; animation-timing-function: steps(1, end); }
  72% { opacity: 1; animation-timing-function: steps(1, end); }
  75%, 100% { opacity: 0; }
}
@keyframes la-scan-eye-shut {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  65% { opacity: 1; animation-timing-function: steps(1, end); }
  72%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-eye .la-scan-eye__corner, .la-scan-eye .la-scan-eye__pupil, .la-scan-eye .la-scan-eye__eye, .la-scan-eye .la-scan-eye__fx-half, .la-scan-eye .la-scan-eye__fx-shut { animation: none !important; } }
`

export function ScanEyeIcon({ size = 24, animate, className, ...props }: ScanEyeIconProps) {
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
      className={`la-scan-eye${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-eye__corner la-scan-eye__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-eye__corner la-scan-eye__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-eye__corner la-scan-eye__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-eye__corner la-scan-eye__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g className="la-scan-eye__eye">
        <circle className="la-scan-eye__pupil" cx="12" cy="12" r="1" />
        <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
      </g>
      {/* the blink: the lid half way down, then shut */}
      <path className="la-scan-eye__fx-half" d="M5.056 12a10.5 10.5 0 0 1 13.888 0a7.5 7.5 0 0 1-13.888 0" />
      <path className="la-scan-eye__fx-shut" d="M5.056 12.8q6.944 2.6 13.888 0" />
    </svg>
  )
}

export default ScanEyeIcon
