import type { SVGProps } from 'react'

export interface ScanBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parcel scanned on the fly: the brackets spread as the box is tossed up, tilting, and they clamp shut on it
// the instant it thuds back down.
const css = `
.la-scan-box .la-scan-box__tl { --x: -1; --y: -1; }
.la-scan-box .la-scan-box__tr { --x: 1; --y: -1; }
.la-scan-box .la-scan-box__br { --x: 1; --y: 1; }
.la-scan-box .la-scan-box__bl { --x: -1; --y: 1; }
.la-scan-box .la-scan-box__box { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-box:hover .la-scan-box__corner, .la-scan-box.la-on .la-scan-box__corner { animation: la-scan-box-lock 1.1s both; }
.la-scan-box:hover .la-scan-box__box, .la-scan-box.la-on .la-scan-box__box { animation: la-scan-box-toss 1.1s both; }
@keyframes la-scan-box-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-box-toss {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { transform: translateY(-4px) rotate(-9deg); animation-timing-function: ease-in-out; }
  42% { transform: translateY(-4px) rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  57% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-box .la-scan-box__corner, .la-scan-box .la-scan-box__box { animation: none !important; } }
`

export function ScanBoxIcon({ size = 24, animate, className, ...props }: ScanBoxIconProps) {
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
      className={`la-scan-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-scan-box__corner la-scan-box__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-box__corner la-scan-box__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-box__corner la-scan-box__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-box__corner la-scan-box__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g className="la-scan-box__box">
        <path d="M12 12v5.5" />
        <path d="M7.264 9.252 12 12l4.737-2.748" />
        <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
      </g>
    </svg>
  )
}

export default ScanBoxIcon
