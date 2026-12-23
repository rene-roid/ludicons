import { useId, type SVGProps } from 'react'

export interface LayoutListIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reordered: the first row is picked up and dragged down in front of the second, which slips up behind it into the
// free place. Both rows are identical, so the list ends as it began. The mask hides the second row where the first
// one covers it.
const css = `
.la-layout-list:hover .la-layout-list__front, .la-layout-list.la-on .la-layout-list__front { animation: la-layout-list-front 1s both; }
.la-layout-list:hover .la-layout-list__cover, .la-layout-list.la-on .la-layout-list__cover { animation: la-layout-list-front 1s both; }
.la-layout-list:hover .la-layout-list__back, .la-layout-list.la-on .la-layout-list__back { animation: la-layout-list-back 1s both; }
@keyframes la-layout-list-front {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18%, 26% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.75, 0, .2, 1); }
  64% { transform: translate(-1px, 11px); animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  88%, 99.9% { transform: translate(0, 11px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-layout-list-back {
  0%, 27% { transform: none; animation-timing-function: cubic-bezier(.75, 0, .2, 1); }
  65%, 99.9% { transform: translate(0, -11px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-list .la-layout-list__front, .la-layout-list .la-layout-list__cover, .la-layout-list .la-layout-list__back { animation: none !important; } }
`

export function LayoutListIcon({ size = 24, animate, className, ...props }: LayoutListIconProps) {
  const maskId = `la-layout-list-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-layout-list${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-layout-list__cover" x="-2" y="1" width="28" height="11" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-layout-list__back">
          <rect width="7" height="7" x="3" y="14" rx="1" />
          <path d="M14 15h7" />
          <path d="M14 20h7" />
        </g>
      </g>
      <g className="la-layout-list__front">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <path d="M14 4h7" />
        <path d="M14 9h7" />
      </g>
    </svg>
  )
}

export default LayoutListIcon
