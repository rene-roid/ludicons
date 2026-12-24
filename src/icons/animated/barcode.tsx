import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BarcodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned at the checkout: a laser line opens above the stripes, sweeps down over them and back up in one steady pass,
// cutting a bright slit through the black wherever it is, and closes where it started.
const css = `
.la-barcode .la-barcode__fx-laser, .la-barcode .la-barcode__fx-slit { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-barcode:hover .la-barcode__fx-laser, .la-barcode.la-on .la-barcode__fx-laser, .la-barcode:hover .la-barcode__fx-slit, .la-barcode.la-on .la-barcode__fx-slit { animation: la-barcode-sweep 1s both; }
@keyframes la-barcode-sweep {
  0% { opacity: 0; transform: translateY(-10px) scaleX(.1); animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; transform: translateY(-10px) scaleX(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.37, 0, .63, 1); }
  46% { opacity: 1; transform: translateY(10px); animation-timing-function: cubic-bezier(.37, 0, .63, 1); }
  82% { opacity: 1; transform: translateY(-10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(-10px) scaleX(.1); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: translateY(-10px) scaleX(.1); }
}
@media (prefers-reduced-motion: reduce) { .la-barcode .la-barcode__fx-laser, .la-barcode .la-barcode__fx-slit { animation: none !important; } }
`

export function BarcodeIcon({ size = 24, animate, className, ...props }: BarcodeIconProps) {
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
      className={`la-barcode${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the slit of light around the laser line */}
        <mask id={`${uid}-slit`} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="#fff" />
          <rect className="la-barcode__fx-slit" x="-2" y="9.7" width="28" height="4.6" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-slit)`}>
        <g>
          <path d="M3 5v14" />
          <path d="M8 5v14" />
          <path d="M12 5v14" />
          <path d="M17 5v14" />
          <path d="M21 5v14" />
        </g>
      </g>
      {/* the scanner's laser line: only exists while scanning */}
      <path className="la-barcode__fx-laser" strokeWidth={1.6} d="M1 12h22" />
    </svg>
  )
}

export default BarcodeIcon
