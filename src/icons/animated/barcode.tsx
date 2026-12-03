import type { SVGProps } from 'react'

export interface BarcodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned at the checkout: a laser line sweeps down across the stripes and back up to the middle, blinks
// twice as it beeps, and the stripes jump one after another from left to right as they are read.
const css = `
.la-barcode__bar-0, .la-barcode__bar-1, .la-barcode__bar-2, .la-barcode__bar-3, .la-barcode__bar-4 { transform-box: fill-box; transform-origin: 50% 100%; }
.la-barcode__fx-laser { opacity: 0; }
.la-barcode:hover .la-barcode__fx-laser, .la-barcode.la-on .la-barcode__fx-laser { animation: la-barcode-sweep .62s both; }
.la-barcode:hover .la-barcode__bar-0, .la-barcode.la-on .la-barcode__bar-0 { animation: la-barcode-read .45s 0.60s both; }
.la-barcode:hover .la-barcode__bar-1, .la-barcode.la-on .la-barcode__bar-1 { animation: la-barcode-read .45s 0.65s both; }
.la-barcode:hover .la-barcode__bar-2, .la-barcode.la-on .la-barcode__bar-2 { animation: la-barcode-read .45s 0.70s both; }
.la-barcode:hover .la-barcode__bar-3, .la-barcode.la-on .la-barcode__bar-3 { animation: la-barcode-read .45s 0.75s both; }
.la-barcode:hover .la-barcode__bar-4, .la-barcode.la-on .la-barcode__bar-4 { animation: la-barcode-read .45s 0.80s both; }
@keyframes la-barcode-sweep {
  0% { opacity: 0; transform: translateY(-8.6px); animation-timing-function: ease-in-out; }
  6% { opacity: 1; transform: translateY(-8.6px); animation-timing-function: ease-in-out; }
  46% { opacity: 1; transform: translateY(8.6px); animation-timing-function: ease-in-out; }
  72% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  78% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; transform: none; }
}
@keyframes la-barcode-read {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { transform: translateY(-2px) scaleY(1.06); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  55% { transform: scaleY(.88); animation-timing-function: ease-out; }
  75% { transform: scaleY(1.03); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-barcode .la-barcode__fx-laser, .la-barcode .la-barcode__bar-0, .la-barcode .la-barcode__bar-1, .la-barcode .la-barcode__bar-2, .la-barcode .la-barcode__bar-3, .la-barcode .la-barcode__bar-4 { animation: none !important; } }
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
      <path className="la-barcode__bar-0" d="M3 5v14" />
      <path className="la-barcode__bar-1" d="M8 5v14" />
      <path className="la-barcode__bar-2" d="M12 5v14" />
      <path className="la-barcode__bar-3" d="M17 5v14" />
      <path className="la-barcode__bar-4" d="M21 5v14" />
      {/* the scanner's laser line: only exists while scanning */}
      <path className="la-barcode__fx-laser" strokeWidth={1.25} d="M1 12h22" />
    </svg>
  )
}

export default BarcodeIcon
