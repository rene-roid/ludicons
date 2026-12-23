import { useId, type SVGProps } from 'react'

export interface ShieldHalfIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Plated half by half: a solid armour plate drops down the left half, then falls away as its twin drops down the right
// half, and that one clears too.
const css = `
.la-shield-half .la-shield-half__fx-solid { opacity: 0; }
.la-shield-half:hover .la-shield-half__fx-solid, .la-shield-half.la-on .la-shield-half__fx-solid { animation: la-shield-half-fx-solid 1.05s steps(1, end) both; }
.la-shield-half:hover .la-shield-half__left, .la-shield-half.la-on .la-shield-half__left { animation: la-shield-half-left 1.05s both; }
.la-shield-half:hover .la-shield-half__right, .la-shield-half.la-on .la-shield-half__right { animation: la-shield-half-right 1.05s both; }
@keyframes la-shield-half-fx-solid {
  0% { opacity: 0; }
  2% { opacity: 1; }
  87%, 100% { opacity: 0; }
}
@keyframes la-shield-half-left {
  0%, 2% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20%, 34% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: translateY(22px); animation-timing-function: linear; }
  88% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  88.5%, 100% { transform: none; }
}
@keyframes la-shield-half-right {
  0%, 34% { transform: translateY(-22px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52%, 68% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { transform: translateY(22px); animation-timing-function: steps(1, end); }
  88.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-half .la-shield-half__fx-solid, .la-shield-half .la-shield-half__left, .la-shield-half .la-shield-half__right { animation: none !important; } }
`

export function ShieldHalfIcon({ size = 24, animate, className, ...props }: ShieldHalfIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shield-half${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-shield-half-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-shield-half__left" x="2" y="1" width="10" height="22" fill="#fff" stroke="none" />
          <rect className="la-shield-half__right" x="12" y="1" width="10" height="22" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <g mask={`url(#la-shield-half-ink-${id})`}>
        <path className="la-shield-half__fx-solid" fill="currentColor" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path d="M12 22V2" />
    </svg>
  )
}

export default ShieldHalfIcon
