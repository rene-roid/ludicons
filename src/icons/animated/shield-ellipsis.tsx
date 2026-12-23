import type { SVGProps } from 'react'

export interface ShieldEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A passcode is typed: the dots are wiped one by one, then punched in left to right, the last one landing as the
// shield bashes forward.
const css = `
.la-shield-ellipsis .la-shield-ellipsis__guard { transform-box: view-box; transform-origin: 12px 22px; }
.la-shield-ellipsis .la-shield-ellipsis__one { transform-box: fill-box; transform-origin: center; }
.la-shield-ellipsis .la-shield-ellipsis__two { transform-box: fill-box; transform-origin: center; }
.la-shield-ellipsis .la-shield-ellipsis__three { transform-box: fill-box; transform-origin: center; }
.la-shield-ellipsis:hover .la-shield-ellipsis__guard, .la-shield-ellipsis.la-on .la-shield-ellipsis__guard { animation: la-shield-ellipsis-guard 1s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__one, .la-shield-ellipsis.la-on .la-shield-ellipsis__one { animation: la-shield-ellipsis-one 1s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__two, .la-shield-ellipsis.la-on .la-shield-ellipsis__two { animation: la-shield-ellipsis-two 1s both; }
.la-shield-ellipsis:hover .la-shield-ellipsis__three, .la-shield-ellipsis.la-on .la-shield-ellipsis__three { animation: la-shield-ellipsis-three 1s both; }
@keyframes la-shield-ellipsis-guard {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  28%, 38% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48%, 58% { transform: translateX(1.5px) rotate(3deg); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-shield-ellipsis-one {
  0%, 15.9% { opacity: 1; transform: none; }
  16%, 25.9% { opacity: 0; transform: scale(2); }
  26% { opacity: 1; transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  42%, 100% { opacity: 1; transform: none; }
}
@keyframes la-shield-ellipsis-two {
  0%, 9.9% { opacity: 1; transform: none; }
  10%, 36.9% { opacity: 0; transform: scale(2); }
  37% { opacity: 1; transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  53%, 100% { opacity: 1; transform: none; }
}
@keyframes la-shield-ellipsis-three {
  0%, 3.9% { opacity: 1; transform: none; }
  4%, 47.9% { opacity: 0; transform: scale(2); }
  48% { opacity: 1; transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shield-ellipsis .la-shield-ellipsis__guard, .la-shield-ellipsis .la-shield-ellipsis__one, .la-shield-ellipsis .la-shield-ellipsis__two, .la-shield-ellipsis .la-shield-ellipsis__three { animation: none !important; } }
`

export function ShieldEllipsisIcon({ size = 24, animate, className, ...props }: ShieldEllipsisIconProps) {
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
      className={`la-shield-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shield-ellipsis__guard">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path className="la-shield-ellipsis__one" d="M8 12h.01" />
        <path className="la-shield-ellipsis__two" d="M12 12h.01" />
        <path className="la-shield-ellipsis__three" d="M16 12h.01" />
      </g>
    </svg>
  )
}

export default ShieldEllipsisIcon
