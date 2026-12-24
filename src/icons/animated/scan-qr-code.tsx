import { type SVGProps, useId } from 'react'

export interface ScanQrCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Read: the brackets spread, a laser line runs down the code and leaves its finder square solid behind it, the
// brackets snap in on it, and then the ink runs out and the brackets open out.
const css = `
.la-scan-qr-code .la-scan-qr-code__fx-laser, .la-scan-qr-code .la-scan-qr-code__fx-ink { opacity: 0; }
.la-scan-qr-code .la-scan-qr-code__tl { --x: -1; --y: -1; }
.la-scan-qr-code .la-scan-qr-code__tr { --x: 1; --y: -1; }
.la-scan-qr-code .la-scan-qr-code__br { --x: 1; --y: 1; }
.la-scan-qr-code .la-scan-qr-code__bl { --x: -1; --y: 1; }
.la-scan-qr-code:hover .la-scan-qr-code__corner, .la-scan-qr-code.la-on .la-scan-qr-code__corner { animation: la-scan-qr-code-corner 1s both; }
.la-scan-qr-code:hover .la-scan-qr-code__fx-laser, .la-scan-qr-code.la-on .la-scan-qr-code__fx-laser { animation: la-scan-qr-code-laser 1s both; }
.la-scan-qr-code:hover .la-scan-qr-code__level, .la-scan-qr-code.la-on .la-scan-qr-code__level { animation: la-scan-qr-code-level 1s both; }
.la-scan-qr-code:hover .la-scan-qr-code__fx-ink, .la-scan-qr-code.la-on .la-scan-qr-code__fx-ink { animation: la-scan-qr-code-ink 1s both; }
@keyframes la-scan-qr-code-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 48% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 69% { transform: translate(calc(var(--x) * -1px), calc(var(--y) * -1px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-scan-qr-code-laser {
  0% { opacity: 0; transform: translate(0px, -0.5px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(0px, -0.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { opacity: 1; transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  48.5% { opacity: 0; transform: translate(0px, 12.5px); }
  100% { opacity: 0; transform: translate(0px, 12.5px); }
}
@keyframes la-scan-qr-code-level {
  0% { transform: translate(0px, -20px); animation-timing-function: steps(1, end); }
  11% { transform: translate(0px, -18.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { transform: translate(0px, -5.5px); animation-timing-function: steps(1, end); }
  69% { transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  94.5%, 100% { transform: none; }
}
@keyframes la-scan-qr-code-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-qr-code .la-scan-qr-code__corner, .la-scan-qr-code .la-scan-qr-code__fx-laser, .la-scan-qr-code .la-scan-qr-code__level, .la-scan-qr-code .la-scan-qr-code__fx-ink { animation: none !important; } }
`

export function ScanQrCodeIcon({ size = 24, animate, className, ...props }: ScanQrCodeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slitId = `la-scan-qr-code-slit-${uid}`
  const doneId = `la-scan-qr-code-done-${uid}`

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
      <defs>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={slitId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-qr-code__fx-laser" stroke="#000" strokeWidth={5} d="M4 6h16" />
        </mask>
        <clipPath id={doneId}>
          <path className="la-scan-qr-code__level" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
      <path className="la-scan-qr-code__corner la-scan-qr-code__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-qr-code__corner la-scan-qr-code__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g mask={`url(#${slitId})`}>
        <path d="M17 12v4a1 1 0 0 1-1 1h-4" />
        <path d="M17 8V7" />
        <path d="M7 17h.01" />
        <rect x="7" y="7" width="5" height="5" rx="1" />
        <g clipPath={`url(#${doneId})`}>
          <path className="la-scan-qr-code__fx-ink" fill="currentColor" d="M8 7h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" />
        </g>
      </g>
      <path className="la-scan-qr-code__fx-laser" d="M4 6h16" />
    </svg>
  )
}

export default ScanQrCodeIcon
