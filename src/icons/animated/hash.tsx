import { type SVGProps } from 'react'

export interface HashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The square in the middle is squeezed shut: both pairs of bars spread wide, clap together into a single cross, hold, and open
// out into the hash again.
const css = `
.la-hash:hover .la-hash__left, .la-hash.la-on .la-hash__left { animation: la-hash-left .95s both; }
.la-hash:hover .la-hash__right, .la-hash.la-on .la-hash__right { animation: la-hash-right .95s both; }
.la-hash:hover .la-hash__top, .la-hash.la-on .la-hash__top { animation: la-hash-top .95s both; }
.la-hash:hover .la-hash__bottom, .la-hash.la-on .la-hash__bottom { animation: la-hash-bottom .95s both; }
@keyframes la-hash-left {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  22%, 27% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38%, 50% { transform: translateX(3px); animation-timing-function: cubic-bezier(.1, .7, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-hash-right {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  22%, 27% { transform: translateX(2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38%, 50% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.1, .7, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-hash-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  22%, 27% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38%, 50% { transform: translateY(3px); animation-timing-function: cubic-bezier(.1, .7, .2, 1); }
  93%, 100% { transform: none; }
}
@keyframes la-hash-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  22%, 27% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  38%, 50% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.1, .7, .2, 1); }
  93%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-hash .la-hash__left, .la-hash .la-hash__right, .la-hash .la-hash__top, .la-hash .la-hash__bottom { animation: none !important; } }
`

export function HashIcon({ size = 24, animate, className, ...props }: HashIconProps) {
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
      className={`la-hash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <line className="la-hash__top" x1="4" x2="20" y1="9" y2="9" />
      <line className="la-hash__bottom" x1="4" x2="20" y1="15" y2="15" />
      <line className="la-hash__left" x1="10" x2="8" y1="3" y2="21" />
      <line className="la-hash__right" x1="16" x2="14" y1="3" y2="21" />
    </svg>
  )
}

export default HashIcon
