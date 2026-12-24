import { type SVGProps } from 'react'

export interface LocateFixedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Getting a fix: the dial turns one way and the other, hunting, swings home and its four marks jab in: locked on, and
// the target in the middle fills up solid; then it opens again.
const css = `
.la-locate-fixed .la-locate-fixed__w { --x: 1; --y: 0; }
.la-locate-fixed .la-locate-fixed__e { --x: -1; --y: 0; }
.la-locate-fixed .la-locate-fixed__n { --x: 0; --y: 1; }
.la-locate-fixed .la-locate-fixed__s { --x: 0; --y: -1; }
.la-locate-fixed .la-locate-fixed__dial { transform-box: view-box; transform-origin: 12px 12px; }
.la-locate-fixed .la-locate-fixed__fx-lock { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-locate-fixed:hover .la-locate-fixed__dial, .la-locate-fixed.la-on .la-locate-fixed__dial { animation: la-locate-fixed-dial 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__tick, .la-locate-fixed.la-on .la-locate-fixed__tick { animation: la-locate-fixed-tick 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__fx-lock, .la-locate-fixed.la-on .la-locate-fixed__fx-lock { animation: la-locate-fixed-lock 1.2s both; }
@keyframes la-locate-fixed-dial {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  11.67% { transform: rotate(-50deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.5% { transform: rotate(45deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.5%, 100% { transform: none; }
}
@keyframes la-locate-fixed-tick {
  0%, 35.83% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.5%, 45.83% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33%, 100% { transform: none; }
}
@keyframes la-locate-fixed-lock {
  0%, 36.67% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50%, 68.33% { transform: scale(.85); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-locate-fixed .la-locate-fixed__dial, .la-locate-fixed .la-locate-fixed__tick, .la-locate-fixed .la-locate-fixed__fx-lock { animation: none !important; } }
`

export function LocateFixedIcon({ size = 24, animate, className, ...props }: LocateFixedIconProps) {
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
      className={`la-locate-fixed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-locate-fixed__dial">
        <line className="la-locate-fixed__tick la-locate-fixed__w" x1="2" x2="5" y1="12" y2="12" />
        <line className="la-locate-fixed__tick la-locate-fixed__e" x1="19" x2="22" y1="12" y2="12" />
        <line className="la-locate-fixed__tick la-locate-fixed__n" x1="12" x2="12" y1="2" y2="5" />
        <line className="la-locate-fixed__tick la-locate-fixed__s" x1="12" x2="12" y1="19" y2="22" />
        <circle cx="12" cy="12" r="7" />
      </g>
      <circle cx="12" cy="12" r="3" />
      <circle className="la-locate-fixed__fx-lock" cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default LocateFixedIcon
