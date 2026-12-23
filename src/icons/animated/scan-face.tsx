import type { SVGProps } from 'react'

export interface ScanFaceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Face ID: the brackets spread and the face rolls once around, turning its head to the left, up, right and down
// as the phone asks; then the brackets lock on and the eyes blink.
const css = `
.la-scan-face .la-scan-face__tl { --x: -1; --y: -1; }
.la-scan-face .la-scan-face__tr { --x: 1; --y: -1; }
.la-scan-face .la-scan-face__br { --x: 1; --y: 1; }
.la-scan-face .la-scan-face__bl { --x: -1; --y: 1; }
.la-scan-face .la-scan-face__eye { transform-box: fill-box; transform-origin: center; }
.la-scan-face:hover .la-scan-face__corner, .la-scan-face.la-on .la-scan-face__corner { animation: la-scan-face-lock 1.1s both; }
.la-scan-face:hover .la-scan-face__face, .la-scan-face.la-on .la-scan-face__face { animation: la-scan-face-roll 1.1s both; }
.la-scan-face:hover .la-scan-face__eye, .la-scan-face.la-on .la-scan-face__eye { animation: la-scan-face-blink 1.1s both; }
@keyframes la-scan-face-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-face-roll {
  0% { transform: none; }
  3.86% { transform: translate(-0.67px, -0.17px); }
  7.71% { transform: translate(-1.63px, -1.09px); }
  11.57% { transform: translate(-1.40px, -2.24px); }
  15.43% { transform: translate(-0.14px, -2.60px); }
  19.29% { transform: translate(1.26px, -2.32px); }
  23.14% { transform: translate(2.37px, -1.38px); }
  27% { transform: translate(2.80px, -0.00px); }
  30.86% { transform: translate(2.37px, 1.38px); }
  34.71% { transform: translate(1.26px, 2.32px); }
  38.57% { transform: translate(-0.14px, 2.60px); }
  42.43% { transform: translate(-1.40px, 2.24px); }
  46.29% { transform: translate(-1.63px, 1.09px); }
  50.14% { transform: translate(-0.67px, 0.17px); }
  54%, 100% { transform: none; }
}
@keyframes la-scan-face-blink {
  0%, 62% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 71% { transform: scale(1.45, .55); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-face .la-scan-face__corner, .la-scan-face .la-scan-face__face, .la-scan-face .la-scan-face__eye { animation: none !important; } }
`

export function ScanFaceIcon({ size = 24, animate, className, ...props }: ScanFaceIconProps) {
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
      className={`la-scan-face${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-face__corner la-scan-face__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-face__corner la-scan-face__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-face__corner la-scan-face__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-face__corner la-scan-face__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g className="la-scan-face__face">
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <path className="la-scan-face__eye" d="M9 9h.01" />
        <path className="la-scan-face__eye" d="M15 9h.01" />
      </g>
    </svg>
  )
}

export default ScanFaceIcon
