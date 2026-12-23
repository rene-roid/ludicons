import { useId } from 'react'
import type { SVGProps } from 'react'

export interface ScanBarcodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Barcode in the viewfinder: the brackets spread, a laser line sweeps down cutting a bright slit through the
// stripes, and the moment it reaches the bottom the brackets snap in: read.
const css = `
.la-scan-barcode .la-scan-barcode__tl { --x: -1; --y: -1; }
.la-scan-barcode .la-scan-barcode__tr { --x: 1; --y: -1; }
.la-scan-barcode .la-scan-barcode__br { --x: 1; --y: 1; }
.la-scan-barcode .la-scan-barcode__bl { --x: -1; --y: 1; }
.la-scan-barcode .la-scan-barcode__fx-laser, .la-scan-barcode__fx-slit { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-barcode:hover .la-scan-barcode__corner, .la-scan-barcode.la-on .la-scan-barcode__corner { animation: la-scan-barcode-lock 1.1s both; }
.la-scan-barcode:hover .la-scan-barcode__fx-laser, .la-scan-barcode.la-on .la-scan-barcode__fx-laser { animation: la-scan-barcode-sweep 1.1s both; }
.la-scan-barcode:hover .la-scan-barcode__fx-slit, .la-scan-barcode.la-on .la-scan-barcode__fx-slit { animation: la-scan-barcode-sweep 1.1s both; }
@keyframes la-scan-barcode-lock {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); }
  54% { transform: translate(calc(var(--x) * 1.7px), calc(var(--y) * 1.7px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 72% { transform: translate(calc(var(--x) * -1.2px), calc(var(--y) * -1.2px)); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-scan-barcode-sweep {
  0% { opacity: 0; transform: translateY(-7.8px) scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: translateY(-7.8px); animation-timing-function: ease-in-out; }
  46% { opacity: 1; transform: translateY(7.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { opacity: 1; transform: translateY(7.8px) scaleX(0); animation-timing-function: steps(1, end); }
  55%, 100% { opacity: 0; transform: translateY(7.8px) scaleX(0); }
}
@media (prefers-reduced-motion: reduce) { .la-scan-barcode .la-scan-barcode__corner, .la-scan-barcode .la-scan-barcode__fx-laser, .la-scan-barcode .la-scan-barcode__fx-slit { animation: none !important; } }
`

export function ScanBarcodeIcon({ size = 24, animate, className, ...props }: ScanBarcodeIconProps) {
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
      className={`la-scan-barcode${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the slit of light around the laser line */}
        <mask id={`${uid}-slit`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" />
          <rect className="la-scan-barcode__fx-slit" x="4" y="9.7" width="16" height="4.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-scan-barcode__corner la-scan-barcode__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-barcode__corner la-scan-barcode__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-barcode__corner la-scan-barcode__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-barcode__corner la-scan-barcode__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g mask={`url(#${uid}-slit)`}>
        <path d="M8 7v10" />
        <path d="M12 7v10" />
        <path d="M17 7v10" />
      </g>
      {/* the laser line: only exists while scanning */}
      <path className="la-scan-barcode__fx-laser" strokeWidth={1.6} d="M5 12h14" />
    </svg>
  )
}

export default ScanBarcodeIcon
