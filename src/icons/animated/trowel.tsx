import { type SVGProps, useId } from 'react'

export interface TrowelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A load of mortar: the trowel draws back and digs in, a load slides on from the tip until the blade is solid,
// and with one thrust it is thrown off the tip again.
const css = `
.la-trowel .la-trowel__fx-load { opacity: 0; }
.la-trowel .la-trowel__trowel { transform-box: view-box; transform-origin: 20px 5px; }
.la-trowel:hover .la-trowel__trowel, .la-trowel.la-on .la-trowel__trowel { animation: la-trowel-dig 0.95s both; }
.la-trowel:hover .la-trowel__fx-load, .la-trowel.la-on .la-trowel__fx-load { animation: la-trowel-load 0.95s both; }
@keyframes la-trowel-dig {
  0% { transform: translate(0px, 0px) rotate(0deg); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  15.79% { transform: translate(-1px, 1px) rotate(0deg); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  37.89% { transform: translate(.8px, -.6px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.47%, 56.84% { transform: translate(-.6px, .8px) rotate(-7deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  68.42% { transform: translate(.8px, -.6px) rotate(0deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.47%, 100% { transform: none; }
}
@keyframes la-trowel-load {
  0% { transform: translate(12px, -12px); opacity: 0; animation-timing-function: steps(1, end); }
  10.53% { transform: translate(12px, -12px); opacity: 1; animation-timing-function: cubic-bezier(.4, .1, .3, 1); }
  42.11%, 60% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  83.16% { transform: translate(12px, -12px); opacity: 1; animation-timing-function: steps(1, end); }
  83.26%, 100% { transform: translate(12px, -12px); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-trowel .la-trowel__trowel, .la-trowel .la-trowel__fx-load { animation: none !important; } }
`

export function TrowelIcon({ size = 24, animate, className, ...props }: TrowelIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bladeId = `la-trowel-blade-${uid}`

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
      className={`la-trowel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bladeId}>
          <path d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36-.612l2.602-9.113a1 1 0 0 0-1.237-1.237z" />
        </clipPath>
      </defs>
      <g className="la-trowel__trowel">
        <path d="M11.612 6.64A1.414 1.414 0 0 0 11 9l6 6a1.414 1.414 0 0 0 2.36-.612l2.602-9.113a1 1 0 0 0-1.237-1.237z" />
        <path d="M5.627 19.373a1 1 0 0 1-3-3l2.746-2.746a1 1 0 0 1 3 3z" />
        <path d="M8.379 13.621 9 13a1.414 1.414 0 0 1 2 0 1.414 1.414 0 0 0 2 0l3-3" />
        <g clipPath={`url(#${bladeId})`}>
          <g className="la-trowel__fx-load">
            <path className="la-trowel__fx-load-in" transform="rotate(-45)" fill="currentColor" stroke="none" d="M2 12q-3 6.4 0 12.8h16V12z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default TrowelIcon
