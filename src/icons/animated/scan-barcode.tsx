import { type SVGProps, useId } from 'react'

export interface ScanBarcodeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the brackets spread, a laser line runs down the bars and leaves them thick and bold behind it, the
// brackets snap in: read. Then the bars go back to size and the brackets open out.
const css = `
.la-scan-barcode .la-scan-barcode__fx-laser, .la-scan-barcode .la-scan-barcode__fx-ink { opacity: 0; }
.la-scan-barcode .la-scan-barcode__tl { --x: -1; --y: -1; }
.la-scan-barcode .la-scan-barcode__tr { --x: 1; --y: -1; }
.la-scan-barcode .la-scan-barcode__br { --x: 1; --y: 1; }
.la-scan-barcode .la-scan-barcode__bl { --x: -1; --y: 1; }
.la-scan-barcode:hover .la-scan-barcode__corner, .la-scan-barcode.la-on .la-scan-barcode__corner { animation: la-scan-barcode-corner 1s both; }
.la-scan-barcode:hover .la-scan-barcode__fx-laser, .la-scan-barcode.la-on .la-scan-barcode__fx-laser { animation: la-scan-barcode-laser 1s both; }
.la-scan-barcode:hover .la-scan-barcode__level, .la-scan-barcode.la-on .la-scan-barcode__level { animation: la-scan-barcode-level 1s both; }
.la-scan-barcode:hover .la-scan-barcode__fx-ink, .la-scan-barcode.la-on .la-scan-barcode__fx-ink { animation: la-scan-barcode-ink 1s both; }
@keyframes la-scan-barcode-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 48% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 69% { transform: translate(calc(var(--x) * -0.9px), calc(var(--y) * -0.9px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89%, 100% { transform: none; }
}
@keyframes la-scan-barcode-laser {
  0% { opacity: 0; transform: translate(0px, -0.5px); animation-timing-function: steps(1, end); }
  11% { opacity: 1; transform: translate(0px, -0.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { opacity: 1; transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  48.5% { opacity: 0; transform: translate(0px, 12.5px); }
  100% { opacity: 0; transform: translate(0px, 12.5px); }
}
@keyframes la-scan-barcode-level {
  0% { transform: translate(0px, -20px); animation-timing-function: steps(1, end); }
  11% { transform: translate(0px, -18.5px); animation-timing-function: cubic-bezier(.4, .1, .6, .9); }
  48% { transform: translate(0px, -5.5px); animation-timing-function: steps(1, end); }
  69% { transform: translate(0px, 5.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  94.5%, 100% { transform: none; }
}
@keyframes la-scan-barcode-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-barcode .la-scan-barcode__corner, .la-scan-barcode .la-scan-barcode__fx-laser, .la-scan-barcode .la-scan-barcode__level, .la-scan-barcode .la-scan-barcode__fx-ink { animation: none !important; } }
`

export function ScanBarcodeIcon({ size = 24, animate, className, ...props }: ScanBarcodeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const slitId = `la-scan-barcode-slit-${uid}`
  const doneId = `la-scan-barcode-done-${uid}`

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
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={slitId}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-scan-barcode__fx-laser" stroke="#000" strokeWidth={5} d="M4 6h16" />
        </mask>
        <clipPath id={doneId}>
          <path className="la-scan-barcode__level" d="M0 0h24v24H0z" />
        </clipPath>
      </defs>
      <path className="la-scan-barcode__corner la-scan-barcode__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-barcode__corner la-scan-barcode__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-barcode__corner la-scan-barcode__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-barcode__corner la-scan-barcode__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <g mask={`url(#${slitId})`}>
        <path d="M8 7v10" />
        <path d="M12 7v10" />
        <path d="M17 7v10" />
        <g clipPath={`url(#${doneId})`}>
          <path className="la-scan-barcode__fx-ink" strokeWidth={3} strokeLinecap="butt" d="M8 6v12M12 6v12M17 6v12" />
        </g>
      </g>
      <path className="la-scan-barcode__fx-laser" d="M4 6h16" />
    </svg>
  )
}

export default ScanBarcodeIcon
