import { type SVGProps, useId } from 'react'

export interface WarehouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Delivery is ready: the roller shutter runs up slat by slat, and there is a truck looking out; it flashes its
// headlights twice, and the shutter comes rattling down and shuts with a clunk.
const css = `
.la-warehouse .la-warehouse__fx-bar, .la-warehouse .la-warehouse__fx-truck { opacity: 0; }
.la-warehouse .la-warehouse__fx-bar { opacity: 0; }
.la-warehouse .la-warehouse__fx-truck { opacity: 0; }
.la-warehouse .la-warehouse__drive { transform-box: view-box; transform-origin: 12px 20px; }
.la-warehouse .la-warehouse__fx-beam { opacity: 0; }
.la-warehouse:hover .la-warehouse__shutter, .la-warehouse.la-on .la-warehouse__shutter { animation: la-warehouse-shutter 1.35s both; }
.la-warehouse:hover .la-warehouse__hole, .la-warehouse.la-on .la-warehouse__hole { animation: la-warehouse-shutter 1.35s both; }
.la-warehouse:hover .la-warehouse__fx-bar, .la-warehouse.la-on .la-warehouse__fx-bar { animation: la-warehouse-bar-show 1.35s both; }
.la-warehouse:hover .la-warehouse__fx-truck, .la-warehouse.la-on .la-warehouse__fx-truck { animation: la-warehouse-truck-show 1.35s both; }
.la-warehouse:hover .la-warehouse__drive, .la-warehouse.la-on .la-warehouse__drive { animation: la-warehouse-drive 1.35s both; }
.la-warehouse:hover .la-warehouse__fx-beam, .la-warehouse.la-on .la-warehouse__fx-beam { animation: la-warehouse-flash 1.35s both; }
.la-warehouse:hover .la-warehouse__set, .la-warehouse.la-on .la-warehouse__set { animation: la-warehouse-clunk 1.35s both; }
@keyframes la-warehouse-shutter {
  0% { transform: none; animation-timing-function: linear; }
  1.48% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  26.67% { transform: translate(0px, -12px); animation-timing-function: linear; }
  66.67% { transform: translate(0px, -12px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  87.41%, 100% { transform: none; }
}
@keyframes la-warehouse-bar-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.19% { opacity: 1; animation-timing-function: steps(1, end); }
  88.15%, 100% { opacity: 0; }
}
@keyframes la-warehouse-truck-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.19% { opacity: 1; animation-timing-function: steps(1, end); }
  88.15%, 100% { opacity: 0; }
}
@keyframes la-warehouse-drive {
  0% { transform: scale(0.8); animation-timing-function: linear; }
  19.26% { transform: scale(0.8); animation-timing-function: cubic-bezier(.3, .5, .3, 1); }
  35.56% { transform: none; animation-timing-function: linear; }
  88.89% { transform: none; animation-timing-function: steps(1, end); }
  89.63%, 100% { transform: none; }
}
@keyframes la-warehouse-flash {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38.52% { opacity: 1; animation-timing-function: steps(1, end); }
  45.19% { opacity: 0; animation-timing-function: steps(1, end); }
  51.11% { opacity: 1; animation-timing-function: steps(1, end); }
  59.26%, 100% { opacity: 0; }
}
@keyframes la-warehouse-clunk {
  0% { transform: none; animation-timing-function: steps(1, end); }
  87.41% { transform: translate(0px, 1px); animation-timing-function: steps(1, end); }
  93.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-warehouse .la-warehouse__shutter, .la-warehouse .la-warehouse__hole, .la-warehouse .la-warehouse__fx-bar, .la-warehouse .la-warehouse__fx-truck, .la-warehouse .la-warehouse__drive, .la-warehouse .la-warehouse__fx-beam, .la-warehouse .la-warehouse__set { animation: none !important; } }
`

export function WarehouseIcon({ size = 24, animate, className, ...props }: WarehouseIconProps) {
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
      className={`la-warehouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-warehouse-door-${uid}`}>
          <path d="M5 9h14v13H5z" />
        </clipPath>
        <clipPath id={`la-warehouse-gap-${uid}`}>
          <path className="la-warehouse__hole" d="M5 22h14v14H5z" />
        </clipPath>
        <mask id={`la-warehouse-lights-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24h-24z" />
          <path fill="#000" stroke="none" d="M9.4 12.8h5.2v2.9H9.4z" />
          <path stroke="#000" strokeWidth="1.7" d="M9.7 17.9h.4M13.9 17.9h.4" />
          <path className="la-warehouse__fx-beam" stroke="#000" strokeWidth="3.2" d="M9.6 17.9h.6M13.8 17.9h.6" />
        </mask>
      </defs>
      <g className="la-warehouse__set">
        <g clipPath={`url(#la-warehouse-gap-${uid})`}>
          <g className="la-warehouse__drive">
            <path className="la-warehouse__fx-truck" mask={`url(#la-warehouse-lights-${uid})`} fill="currentColor" stroke="none" d="M8 20.5V12.6a1.4 1.4 0 0 1 1.4-1.4h5.2a1.4 1.4 0 0 1 1.4 1.4v7.9z" />
          </g>
        </g>
        <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" />
        <g clipPath={`url(#la-warehouse-door-${uid})`}>
          <g className="la-warehouse__shutter">
            <path d="M6 13h12" />
            <path d="M6 17h12" />
            <path className="la-warehouse__fx-bar" d="M6 21h12" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default WarehouseIcon
