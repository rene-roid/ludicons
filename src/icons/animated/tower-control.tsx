import { type SVGProps, useId } from 'react'

export interface TowerControlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On watch: the radar bar on the mast turns round, and its beam goes over the windows of the cab from one side to the
// other and back again.
const css = `
.la-tower-control .la-tower-control__fx-bar, .la-tower-control .la-tower-control__fx-beam { opacity: 0; }
.la-tower-control:hover .la-tower-control__fx-bar, .la-tower-control.la-on .la-tower-control__fx-bar { animation: la-tower-control-bar 1s both; }
.la-tower-control:hover .la-tower-control__fx-beam, .la-tower-control.la-on .la-tower-control__fx-beam { animation: la-tower-control-beam 1s both; }
@keyframes la-tower-control-bar {
  0% { opacity: 1; stroke-dasharray: 2 99; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { opacity: 1; stroke-dasharray: 2 99; stroke-dashoffset: -3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75% { opacity: 1; stroke-dasharray: 8 99; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  98%, 100% { opacity: 1; stroke-dasharray: 2 99; stroke-dashoffset: -3; }
}
@keyframes la-tower-control-beam {
  0% { opacity: 1; transform: translate(-9.5px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 50% { opacity: 1; transform: translate(4.6px, 0px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96% { opacity: 1; transform: translate(-9.5px, 0px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tower-control .la-tower-control__fx-bar, .la-tower-control .la-tower-control__fx-beam { animation: none !important; } }
`

export function TowerControlIcon({ size = 24, animate, className, ...props }: TowerControlIconProps) {
  const id = `la-tower-control-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tower-control${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cab`}>
          <path d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-cab)`}>
        <path className="la-tower-control__fx-beam" fill="currentColor" stroke="none" d="M9 5h6l-1 9h-4z" />
      </g>
      <path d="M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" />
      <path d="M8 13v9" />
      <path d="M16 22v-9" />
      <path d="m9 6 1 7" />
      <path d="m15 6-1 7" />
      <path d="M12 6V2" />
      <path d="M13 2h-2" />
      <path className="la-tower-control__fx-bar" d="M8 2h8" />
    </svg>
  )
}

export default TowerControlIcon
