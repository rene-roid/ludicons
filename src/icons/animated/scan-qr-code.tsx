import type { SVGProps } from 'react'

export interface ScanQrCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A code held sideways: the brackets spread while the code turns a quarter onto its side, it is turned back the
// right way up, and the brackets clamp down as it squares up: read.
const css = `
.la-scan-qr-code .la-scan-qr-code__tl { --x: -1; --y: -1; }
.la-scan-qr-code .la-scan-qr-code__tr { --x: 1; --y: -1; }
.la-scan-qr-code .la-scan-qr-code__br { --x: 1; --y: 1; }
.la-scan-qr-code .la-scan-qr-code__bl { --x: -1; --y: 1; }
.la-scan-qr-code .la-scan-qr-code__code { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-qr-code:hover .la-scan-qr-code__corner, .la-scan-qr-code.la-on .la-scan-qr-code__corner { animation: la-scan-qr-code-lock 1.1s both; }
.la-scan-qr-code:hover .la-scan-qr-code__code, .la-scan-qr-code.la-on .la-scan-qr-code__code { animation: la-scan-qr-code-turn 1.1s both; }
@keyframes la-scan-qr-code-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-qr-code-turn {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22%, 32% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-qr-code .la-scan-qr-code__corner, .la-scan-qr-code .la-scan-qr-code__code { animation: none !important; } }
`

export function ScanQrCodeIcon({ size = 24, animate, className, ...props }: ScanQrCodeIconProps) {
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
      className={`la-scan-qr-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-qr-code__corner la-scan-qr-code__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g className="la-scan-qr-code__code">
        <path d="M17 12v4a1 1 0 0 1-1 1h-4" />
        <path d="M17 8V7" />
        <path d="M7 17h.01" />
        <rect x="7" y="7" width="5" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default ScanQrCodeIcon
