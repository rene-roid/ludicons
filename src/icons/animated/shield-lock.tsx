import { useId, type SVGProps } from 'react'

export interface ShieldLockIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Locked down: the shackle springs open and the padlock hops, then it snaps shut, and the shield slams solid outwards from
// the lock before it stands down again.
const css = `
.la-shield-lock .la-shield-lock__fx-solid { opacity: 0; }
.la-shield-lock .la-shield-lock__shackle { transform-box: view-box; transform-origin: 15px 17px; }
.la-shield-lock .la-shield-lock__flood { transform-box: view-box; transform-origin: 17px 17px; }
.la-shield-lock .la-shield-lock__hole { transform-box: view-box; transform-origin: 17px 17px; transform: scale(0); }
.la-shield-lock:hover .la-shield-lock__body, .la-shield-lock.la-on .la-shield-lock__body { animation: la-shield-lock-body 1.05s both; }
.la-shield-lock:hover .la-shield-lock__shackle, .la-shield-lock.la-on .la-shield-lock__shackle { animation: la-shield-lock-shackle 1.05s both; }
.la-shield-lock:hover .la-shield-lock__fx-solid, .la-shield-lock.la-on .la-shield-lock__fx-solid { animation: la-shield-lock-fx-solid 1.05s steps(1, end) both; }
.la-shield-lock:hover .la-shield-lock__flood, .la-shield-lock.la-on .la-shield-lock__flood { animation: la-shield-lock-flood 1.05s both; }
.la-shield-lock:hover .la-shield-lock__hole, .la-shield-lock.la-on .la-shield-lock__hole { animation: la-shield-lock-hole 1.05s both; }
@keyframes la-shield-lock-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 27% { transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-shield-lock-shackle {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 27% { transform: rotate(-36deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35%, 100% { transform: none; }
}
@keyframes la-shield-lock-fx-solid {
  0% { opacity: 0; }
  35% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-shield-lock-flood {
  0%, 35% { transform: scale(.38); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53%, 100% { transform: scale(1); }
}
@keyframes la-shield-lock-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  66% { transform: scale(.35); animation-timing-function: cubic-bezier(.4, 0, .7, 1); }
  88%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) { .la-shield-lock .la-shield-lock__body, .la-shield-lock .la-shield-lock__shackle, .la-shield-lock .la-shield-lock__fx-solid, .la-shield-lock .la-shield-lock__flood, .la-shield-lock .la-shield-lock__hole { animation: none !important; } }
`

export function ShieldLockIcon({ size = 24, animate, className, ...props }: ShieldLockIconProps) {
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
      className={`la-shield-lock${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-shield-lock-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-shield-lock__flood" cx="17" cy="17" r="21" fill="#fff" stroke="none" />
          <circle className="la-shield-lock__hole" cx="17" cy="17" r="21" fill="#000" stroke="none" />
          <path d="M19 17v-2a2 2 0 0 0-4 0v2zM13 17h8v5h-8z" fill="#000" stroke="#000" strokeWidth={5.2} />
        </mask>
      </defs>
      <g mask={`url(#la-shield-lock-ink-${id})`}>
        <path className="la-shield-lock__fx-solid" fill="currentColor" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      </g>
      <path d="M20 9.807V6a1 1 0 0 0-1-1c-2 0-4.49-1.19-6.24-2.72a1.17 1.17 0 0 0-1.52 0C9.5 3.8 7 5 5 5a1 1 0 0 0-1 1v7c0 3.88 2.107 6.254 5 7.796" />
      <g className="la-shield-lock__body">
        <path className="la-shield-lock__shackle" d="M19 17v-2a2 2 0 0 0-4 0v2" />
        <rect x="13" y="17" width="8" height="5" rx="1" />
      </g>
    </svg>
  )
}

export default ShieldLockIcon
