import { useId, type SVGProps } from 'react'

export interface QrCodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: a laser line runs down the code from top to bottom and leaves the three corner squares solid behind
// it: read. They hold for a moment and open from their middle.
const css = `
.la-qr-code .la-qr-code__fx-beam, .la-qr-code .la-qr-code__fx-ink { opacity: 0; }
.la-qr-code .la-qr-code__fx-beam { transform-box: view-box; transform-origin: 12px 0; }
.la-qr-code .la-qr-code__hole { transform-box: fill-box; transform-origin: center; transform: scale(0); }
.la-qr-code:hover .la-qr-code__fx-beam, .la-qr-code.la-on .la-qr-code__fx-beam { animation: la-qr-code-beam .95s both; }
.la-qr-code:hover .la-qr-code__level, .la-qr-code.la-on .la-qr-code__level { animation: la-qr-code-level .95s both; }
.la-qr-code:hover .la-qr-code__fx-ink, .la-qr-code.la-on .la-qr-code__fx-ink { animation: la-qr-code-ink .95s both; }
.la-qr-code:hover .la-qr-code__hole, .la-qr-code.la-on .la-qr-code__hole { animation: la-qr-code-clear .95s both; }
@keyframes la-qr-code-beam {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  58.95% { opacity: 1; transform: translateY(22.4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  73% { opacity: 1; transform: translateY(22.4px) scaleX(0); animation-timing-function: steps(1, end); }
  73.1%, 100% { opacity: 0; transform: translateY(22.4px) scaleX(0); }
}
@keyframes la-qr-code-level {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.16% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  58.95% { transform: translateY(22.4px); animation-timing-function: steps(1, end); }
  59.05% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  99.89% { transform: translateY(24px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-qr-code-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3.16% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-qr-code-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  75.79% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.89% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-qr-code .la-qr-code__fx-beam, .la-qr-code .la-qr-code__level, .la-qr-code .la-qr-code__fx-ink, .la-qr-code .la-qr-code__hole { animation: none !important; } }
`

export function QrCodeIcon({ size = 24, animate, className, ...props }: QrCodeIconProps) {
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
      className={`la-qr-code${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-qr-code-slit-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-qr-code__fx-beam" stroke="#000" strokeWidth={5} d="M1 0h22" />
        </mask>
        <clipPath id={`la-qr-code-read-${uid}`}>
          <path className="la-qr-code__level" d="M0-24h24V0H0z" />
        </clipPath>
        <mask id={`la-qr-code-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-qr-code__hole" fill="#000" stroke="none" d="M3 3h5v5h-5z" />
          <path className="la-qr-code__hole" fill="#000" stroke="none" d="M16 3h5v5h-5z" />
          <path className="la-qr-code__hole" fill="#000" stroke="none" d="M3 16h5v5h-5z" />
        </mask>
      </defs>
      <g mask={`url(#la-qr-code-slit-${uid})`}>
        <rect width="5" height="5" x="3" y="3" rx="1" />
        <rect width="5" height="5" x="16" y="3" rx="1" />
        <rect width="5" height="5" x="3" y="16" rx="1" />
        <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
        <path d="M21 21v.01" />
        <path d="M12 7v3a2 2 0 0 1-2 2H7" />
        <path d="M3 12h.01" />
        <path d="M12 3h.01" />
        <path d="M12 16v.01" />
        <path d="M16 12h1" />
        <path d="M21 12v.01" />
        <path d="M12 21v-1" />
        <g clipPath={`url(#la-qr-code-read-${uid})`}>
          <path className="la-qr-code__fx-ink" mask={`url(#la-qr-code-ink-${uid})`} fill="currentColor" stroke="none" d="M3 3h5v5h-5zM16 3h5v5h-5zM3 16h5v5h-5z" />
        </g>
      </g>
      <path className="la-qr-code__fx-beam" d="M2 0h20" />
    </svg>
  )
}

export default QrCodeIcon
