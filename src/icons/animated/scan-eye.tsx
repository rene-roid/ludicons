import { type SVGProps } from 'react'

export interface ScanEyeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looked over: the brackets spread, the eye looks to one side and to the other as asked, and as it looks straight
// ahead again the brackets close in on it and the pupil widens; then everything eases open.
const css = `
.la-scan-eye .la-scan-eye__tl { --x: -1; --y: -1; }
.la-scan-eye .la-scan-eye__tr { --x: 1; --y: -1; }
.la-scan-eye .la-scan-eye__br { --x: 1; --y: 1; }
.la-scan-eye .la-scan-eye__bl { --x: -1; --y: 1; }
.la-scan-eye .la-scan-eye__iris { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-eye:hover .la-scan-eye__corner, .la-scan-eye.la-on .la-scan-eye__corner { animation: la-scan-eye-corner 1s both; }
.la-scan-eye:hover .la-scan-eye__pupil, .la-scan-eye.la-on .la-scan-eye__pupil { animation: la-scan-eye-pupil 1s both; }
.la-scan-eye:hover .la-scan-eye__iris, .la-scan-eye.la-on .la-scan-eye__iris { animation: la-scan-eye-iris 1s both; }
@keyframes la-scan-eye-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 52% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66%, 72% { transform: translate(calc(var(--x) * -1.4px), calc(var(--y) * -1.4px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-eye-pupil {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15%, 22% { transform: translateX(-3.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 44% { transform: translateX(3.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59%, 100% { transform: none; }
}
@keyframes la-scan-eye-iris {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68%, 73% { transform: scale(1.8); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-eye .la-scan-eye__corner, .la-scan-eye .la-scan-eye__pupil, .la-scan-eye .la-scan-eye__iris { animation: none !important; } }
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
      <g className="la-scan-eye__pupil">
        <circle className="la-scan-eye__iris" cx="12" cy="12" r="1" />
      </g>
      <path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" />
    </svg>
  )
}

export default ScanEyeIcon
