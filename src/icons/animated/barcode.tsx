import type { SVGProps } from 'react'

export interface BarcodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned at the checkout: a thin laser line flicks on above the stripes, sweeps quickly down past them and
// back up to the middle, then zips shut to a point like a scanner switching off; the stripes give one sharp jolt
// together as the code is read (beep).
const css = `
.la-barcode__bars { transform-box: view-box; transform-origin: 12px 19px; }
.la-barcode__fx-laser { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-barcode:hover .la-barcode__fx-laser, .la-barcode.la-on .la-barcode__fx-laser { animation: la-barcode-sweep 1s both; }
.la-barcode:hover .la-barcode__bars, .la-barcode.la-on .la-barcode__bars { animation: la-barcode-beep 1s both; }
@keyframes la-barcode-sweep {
  0% { opacity: 0; transform: translateY(-9.3px) scaleX(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6% { opacity: 1; transform: translateY(-9.3px); animation-timing-function: ease-in-out; }
  28% { opacity: 1; transform: translateY(9.3px); animation-timing-function: ease-in-out; }
  46%, 52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  61%, 100% { opacity: 0; transform: scaleX(0); }
}
@keyframes la-barcode-beep {
  0%, 54% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60% { transform: scaleY(.84); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translateY(-1.6px) scale(1.02, 1.08); animation-timing-function: ease-in-out; }
  80% { transform: scaleY(.96); animation-timing-function: ease-in-out; }
  90% { transform: scaleY(1.01); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-barcode .la-barcode__fx-laser, .la-barcode .la-barcode__bars { animation: none !important; } }
`

export function BarcodeIcon({ size = 24, animate, className, ...props }: BarcodeIconProps) {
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
      <g className="la-barcode__bars">
        <path d="M3 5v14" />
        <path d="M8 5v14" />
        <path d="M12 5v14" />
        <path d="M17 5v14" />
        <path d="M21 5v14" />
      </g>
      {/* the scanner's laser line: only exists while scanning */}
      <path className="la-barcode__fx-laser" strokeWidth={1} d="M.6 12h22.8" />
    </svg>
  )
}

export default BarcodeIcon
