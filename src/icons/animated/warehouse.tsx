import { type SVGProps, useId } from 'react'

export interface WarehouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ready to leave: the shutter runs up, the truck behind it comes forward into the gate, and the shutter runs
// down again.
const css = `
.la-warehouse .la-warehouse__drive { transform-box: view-box; transform-origin: 12px 20px; }
.la-warehouse .la-warehouse__fx-bar, .la-warehouse .la-warehouse__fx-truck { opacity: 0; }
.la-warehouse:hover .la-warehouse__door, .la-warehouse.la-on .la-warehouse__door, .la-warehouse:hover .la-warehouse__hole, .la-warehouse.la-on .la-warehouse__hole { animation: la-warehouse-door 1.05s both; }
.la-warehouse:hover .la-warehouse__fx-bar, .la-warehouse.la-on .la-warehouse__fx-bar { animation: la-warehouse-fx-bar 1.05s both; }
.la-warehouse:hover .la-warehouse__fx-truck, .la-warehouse.la-on .la-warehouse__fx-truck { animation: la-warehouse-fx-truck 1.05s both; }
.la-warehouse:hover .la-warehouse__drive, .la-warehouse.la-on .la-warehouse__drive { animation: la-warehouse-drive 1.05s both; }
@keyframes la-warehouse-door {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.57%, 60.95% { transform: translateY(-12px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-warehouse-fx-bar {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.52%, 100% { opacity: 0; }
}
@keyframes la-warehouse-fx-truck {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  93.52%, 100% { opacity: 0; }
}
@keyframes la-warehouse-drive {
  0%, 12.38% { transform: scale(.78); animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  40.95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-warehouse .la-warehouse__door, .la-warehouse .la-warehouse__hole, .la-warehouse .la-warehouse__fx-bar, .la-warehouse .la-warehouse__fx-truck, .la-warehouse .la-warehouse__drive { animation: none !important; } }
`

export function WarehouseIcon({ size = 24, animate, className, ...props }: WarehouseIconProps) {
  const id = `la-warehouse-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <clipPath id={`${id}-door`}>
          <path d="M5 9h14v13H5z" />
        </clipPath>
        <clipPath id={`${id}-gap`}>
          <path className="la-warehouse__hole" d="M5 22h14v14H5z" />
        </clipPath>
        <mask id={`${id}-lights`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path fill="#000" stroke="none" d="M9.4 12.8h5.2v2.9H9.4z" />
          <path stroke="#000" strokeWidth={1.5} d="M9.7 17.9h.4M13.9 17.9h.4" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-gap)`}>
        <g className="la-warehouse__drive">
          <path className="la-warehouse__fx-truck" mask={`url(#${id}-lights)`} fill="currentColor" stroke="none" d="M8 20.5V12.6a1.4 1.4 0 0 1 1.4-1.4h5.2a1.4 1.4 0 0 1 1.4 1.4v7.9z" />
        </g>
      </g>
      <path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11" />
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z" />
      <g clipPath={`url(#${id}-door)`}>
        <g className="la-warehouse__door">
          <path d="M6 13h12" />
          <path d="M6 17h12" />
          <path className="la-warehouse__fx-bar" d="M6 21h12" />
        </g>
      </g>
    </svg>
  )
}

export default WarehouseIcon
