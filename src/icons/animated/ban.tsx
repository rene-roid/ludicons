import type { SVGProps } from 'react'

export interface BanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Barred: the bar winds back a little, then swings half a turn round the ring and slams shut across it, and the
// sign takes the blow. Half a turn brings a bar exactly back to where it was.
const css = `
.la-ban .la-ban__bar { transform-box: view-box; transform-origin: 12px 12px; }
.la-ban:hover .la-ban__bar, .la-ban.la-on .la-ban__bar { animation: la-ban-bar .8s both; }
.la-ban:hover .la-ban__sign, .la-ban.la-on .la-ban__sign { animation: la-ban-blow .8s both; }
@keyframes la-ban-bar {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25%, 28.75% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  62.5% { transform: rotate(180deg); animation-timing-function: steps(1, end); }
  62.63%, 100% { transform: none; }
}
@keyframes la-ban-blow {
  0% { transform: none; animation-timing-function: linear; }
  61.25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-ban .la-ban__bar, .la-ban .la-ban__sign { animation: none !important; } }
`

export function BanIcon({ size = 24, animate, className, ...props }: BanIconProps) {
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
      className={`la-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-ban__sign">
        <circle cx="12" cy="12" r="10" />
        <path className="la-ban__bar" d="M4.929 4.929 19.07 19.071" />
      </g>
    </svg>
  )
}

export default BanIcon
