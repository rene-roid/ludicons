import type { SVGProps } from 'react'

export interface ShieldLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The shackle springs open and the shield swings away, then the shield slams back and the shackle snaps shut with
// it.
const css = `
.la-shield-lock .la-shield-lock__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-lock .la-shield-lock__shackle { transform-box: view-box; transform-origin: 19px 17px; }
.la-shield-lock:hover .la-shield-lock__guard, .la-shield-lock.la-on .la-shield-lock__guard { animation: la-shield-lock-guard 1s both; }
.la-shield-lock:hover .la-shield-lock__shackle, .la-shield-lock.la-on .la-shield-lock__shackle { animation: la-shield-lock-snap 1s both; }
.la-shield-lock:hover .la-shield-lock__lock, .la-shield-lock.la-on .la-shield-lock__lock { animation: la-shield-lock-jolt 1s both; }
@keyframes la-shield-lock-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-lock-snap {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: translateY(-1px) rotate(30deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 100% { transform: none; }
}
@keyframes la-shield-lock-jolt {
  0%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 60% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-lock .la-shield-lock__guard, .la-shield-lock .la-shield-lock__shackle, .la-shield-lock .la-shield-lock__lock { animation: none !important; } }
`

export function ShieldLockIcon({ size = 24, animate, className, ...props }: ShieldLockIconProps) {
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
      className={`la-shield-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-shield-lock__guard" d="M20 9.807V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 3.88 2.107 6.254 5 7.796" />
      <g className="la-shield-lock__lock">
        <path className="la-shield-lock__shackle" d="M19 17v-2a2 2 0 0 0-4 0v2" />
        <rect x="13" y="17" width="8" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default ShieldLockIcon
