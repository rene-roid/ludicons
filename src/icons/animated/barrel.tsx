import { useId, type SVGProps } from 'react'

export interface BarrelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled up: the level rises through the barrel from the bottom to the top, with the staves and hoops showing white where it
// has passed, stays full for a moment, and is drawn off again.
const css = `
.la-barrel .la-barrel__fx-level { opacity: 0; }
.la-barrel:hover .la-barrel__fx-level, .la-barrel.la-on .la-barrel__fx-level { animation: la-barrel-level 1.1s both; }
@keyframes la-barrel-level {
  0% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  42%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  96% { opacity: 1; transform: translateY(21px); animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; transform: translateY(21px); }
}
@media (prefers-reduced-motion: reduce) { .la-barrel .la-barrel__fx-level { animation: none !important; } }
`

export function BarrelIcon({ size = 24, animate, className, ...props }: BarrelIconProps) {
  const id = `la-barrel-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-barrel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-wood`}>
          <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
        </clipPath>
        <mask id={`${id}-full`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.6}>
            <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
            <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
            <path d="M4.67 17h14.67" />
            <path d="M4.67 7h14.67" />
          </g>
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-barrel__fx-level" fill="#000" stroke="none" d="M2 1.5h20v21H2z" />
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
        <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
        <path d="M4.67 17h14.67" />
        <path d="M4.67 7h14.67" />
      </g>
      <g clipPath={`url(#${id}-wood)`}>
        <g mask={`url(#${id}-full)`}>
          <path className="la-barrel__fx-level" fill="currentColor" stroke="none" d="M2 1.5h20v21H2z" />
        </g>
      </g>
      <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
    </svg>
  )
}

export default BarrelIcon
