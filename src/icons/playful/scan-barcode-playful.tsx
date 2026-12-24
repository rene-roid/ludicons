import { type SVGProps, useId } from 'react'

export interface ScanBarcodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whose stripes are these? The brackets spread, the laser runs down the bars, and behind it they turn out to be on a
// zebra; the brackets snap in, it swishes its tail and tosses its head, and the laser runs back up and leaves only
// the bars.
const css = `
.la-scan-barcode-playful .la-scan-barcode-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-barcode-playful .la-scan-barcode-playful__fx-laser, .la-scan-barcode-playful .la-scan-barcode-playful__fx-zebra { opacity: 0; }
.la-scan-barcode-playful .la-scan-barcode-playful__head { transform-box: view-box; transform-origin: 13.5px 10.5px; }
.la-scan-barcode-playful .la-scan-barcode-playful__tail { transform-box: view-box; transform-origin: 5.8px 10.6px; }
.la-scan-barcode-playful .la-scan-barcode-playful__fx-laser { transform-box: view-box; transform-origin: 12px 0px; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__frame, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__frame { animation: la-scan-barcode-playful-frame 1.6s both; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__laser, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__laser { animation: la-scan-barcode-playful-laser 1.6s both; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__fx-laser, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__fx-laser { animation: la-scan-barcode-playful-show-laser 1.6s both; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__fx-zebra, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__fx-zebra { animation: la-scan-barcode-playful-show-zebra 1.6s both; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__head, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__head { animation: la-scan-barcode-playful-head 1.6s both; }
.la-scan-barcode-playful:hover .la-scan-barcode-playful__tail, .la-scan-barcode-playful.la-on .la-scan-barcode-playful__tail { animation: la-scan-barcode-playful-tail 1.6s both; }
@keyframes la-scan-barcode-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10%, 35.63% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.75% { transform: scale(1.02); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 89.38% { transform: scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.75%, 100% { transform: none; }
}
@keyframes la-scan-barcode-playful-laser {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4%, 11.25% { transform: translate(0px, 3.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35%, 64% { transform: translate(0px, 20.2px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  85% { transform: translate(0px, 3.8px); animation-timing-function: linear; }
  93% { transform: translate(0px, 3.8px); animation-timing-function: steps(1, end); }
  93.1%, 100% { transform: none; }
}
@keyframes la-scan-barcode-playful-show-laser {
  0% { opacity: 0; transform: scaleX(0); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11.25%, 35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43% { opacity: 1; transform: scaleX(0); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 84% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { opacity: 1; transform: scaleX(0); }
}
@keyframes la-scan-barcode-playful-show-zebra {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  11.25% { opacity: 1; animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; }
}
@keyframes la-scan-barcode-playful-head {
  0%, 41.25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.75% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-scan-barcode-playful-tail {
  0%, 41.25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.75% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.38% { transform: rotate(34deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-barcode-playful .la-scan-barcode-playful__frame, .la-scan-barcode-playful .la-scan-barcode-playful__laser, .la-scan-barcode-playful .la-scan-barcode-playful__fx-laser, .la-scan-barcode-playful .la-scan-barcode-playful__fx-zebra, .la-scan-barcode-playful .la-scan-barcode-playful__head, .la-scan-barcode-playful .la-scan-barcode-playful__tail { animation: none !important; } }
`

export function ScanBarcodePlayfulIcon({ size = 24, animate, className, ...props }: ScanBarcodePlayfulIconProps) {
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
      className={`la-scan-barcode-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-scan-barcode-playful-below-${uid}`}>
          <path className="la-scan-barcode-playful__laser" d="M0 0h24v24H0z" />
        </clipPath>
        <clipPath id={`la-scan-barcode-playful-above-${uid}`}>
          <path className="la-scan-barcode-playful__laser" d="M0-24h24v24H0z" />
        </clipPath>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-scan-barcode-playful-slit-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-scan-barcode-playful__laser">
            <path className="la-scan-barcode-playful__fx-laser" stroke="#000" strokeWidth={3.8} d="M2 0h20" />
          </g>
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-scan-barcode-playful-stripes-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.3} d="m7.8 8.6-.3 4.2M10.1 8.6 10 12.8M12.4 8.6v4.2" />
        </mask>
        <mask maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" id={`la-scan-barcode-playful-face-${uid}`}>
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.1} d="m12.9 7.6 3 1.9" />
          <circle cx="16.3" cy="7.3" r=".55" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-scan-barcode-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-barcode-playful-slit-${uid})`}>
        <g clipPath={`url(#la-scan-barcode-playful-below-${uid})`}>
          <path d="M8 7v10" />
          <path d="M12 7v10" />
          <path d="M17 7v10" />
        </g>
        <g clipPath={`url(#la-scan-barcode-playful-above-${uid})`}>
          <g mask={`url(#la-scan-barcode-playful-stripes-${uid})`}>
            <path className="la-scan-barcode-playful__fx-zebra" fill="currentColor" stroke="none" d="M5 11.8c0-1.4.9-2.3 2.3-2.3h7v4.9H6c-.7-.7-1-1.6-1-2.6z" />
          </g>
          <path className="la-scan-barcode-playful__fx-zebra" strokeWidth={1.5} d="M6.2 13.5v4.6M8.6 13.8v4.3M11.6 13.8v4.3M13.9 13v5.1" />
          <g className="la-scan-barcode-playful__tail">
            <path className="la-scan-barcode-playful__fx-zebra" strokeWidth={1.2} d="M5.8 10.6C4.7 11 4.4 12 4.3 13.6" />
          </g>
          <g className="la-scan-barcode-playful__head">
            <g mask={`url(#la-scan-barcode-playful-face-${uid})`}>
              <path className="la-scan-barcode-playful__fx-zebra" fill="currentColor" stroke="none" d="M11.2 10c1.1-1.5 2-3 2.8-4.4l.6-1.4 1.1 1.3c1.6.4 3 1.7 4 3 .7 1-.2 2.2-1.4 1.9l-2.2-.5c-.5 1.2-.9 2.4-1.8 3.4z" />
            </g>
          </g>
        </g>
      </g>
      <g className="la-scan-barcode-playful__laser">
        <path className="la-scan-barcode-playful__fx-laser" strokeWidth={1.4} d="M4.8 0h14.4" />
      </g>
    </svg>
  )
}

export default ScanBarcodePlayfulIcon
