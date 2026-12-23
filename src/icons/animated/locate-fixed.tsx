import { type SVGProps, useId } from 'react'

export interface LocateFixedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The target gets away: it shrinks to a dot and dodges about inside the ring while the dial turns after it, one way and
// the other; the dial swings home, the four marks jab in and it is pinned in the middle, lit up solid.
const css = `
.la-locate-fixed .la-locate-fixed__w { --x: 1; --y: 0; }
.la-locate-fixed .la-locate-fixed__e { --x: -1; --y: 0; }
.la-locate-fixed .la-locate-fixed__n { --x: 0; --y: 1; }
.la-locate-fixed .la-locate-fixed__s { --x: 0; --y: -1; }
.la-locate-fixed .la-locate-fixed__dial { transform-box: view-box; transform-origin: 12px 12px; }
.la-locate-fixed .la-locate-fixed__fx-dot { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-locate-fixed .la-locate-fixed__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-locate-fixed:hover .la-locate-fixed__dial, .la-locate-fixed.la-on .la-locate-fixed__dial { animation: la-locate-fixed-dial 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__tick, .la-locate-fixed.la-on .la-locate-fixed__tick { animation: la-locate-fixed-tick 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__target, .la-locate-fixed.la-on .la-locate-fixed__target { animation: la-locate-fixed-target 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__fx-dot, .la-locate-fixed.la-on .la-locate-fixed__fx-dot { animation: la-locate-fixed-dot 1.2s both; }
.la-locate-fixed:hover .la-locate-fixed__hole, .la-locate-fixed.la-on .la-locate-fixed__hole { animation: la-locate-fixed-hole 1.2s both; }
@keyframes la-locate-fixed-dial {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11.67% { transform: rotate(-50deg); animation-timing-function: ease-in-out; }
  27.5% { transform: rotate(45deg); animation-timing-function: ease-in-out; }
  37.5% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-fixed-tick {
  0% { transform: none; animation-timing-function: linear; }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.83% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: linear; }
  45% { transform: translate(calc(var(--x) * 2px), calc(var(--y) * 2px)); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-locate-fixed-target {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.42% { opacity: 0; animation-timing-function: steps(1, end); }
  91.67% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes la-locate-fixed-dot {
  0% { opacity: 0; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  1.42% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.67% { opacity: 1; transform: translate(-2.6px, -2px) scale(0.5); animation-timing-function: ease-in-out; }
  20% { opacity: 1; transform: translate(1px, -2.8px) scale(0.5); animation-timing-function: ease-in-out; }
  27.5% { opacity: 1; transform: translate(2.9px, 1.3px) scale(0.5); animation-timing-function: ease-in-out; }
  32.5% { opacity: 1; transform: translate(0px, 2.6px) scale(0.5); animation-timing-function: ease-in-out; }
  37.5% { opacity: 1; transform: translate(0px, 0px) scale(0.5); animation-timing-function: steps(1, end); }
  40.83% { opacity: 1; transform: translate(0px, 0px) scale(0.65); animation-timing-function: linear; }
  45.42% { opacity: 1; transform: translate(0px, 0px) scale(0.65); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55% { opacity: 1; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  91.67% { opacity: 0; transform: translate(0px, 0px) scale(1); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 0px) scale(1); }
}
@keyframes la-locate-fixed-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { transform: scale(0); animation-timing-function: linear; }
  75% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-locate-fixed .la-locate-fixed__dial, .la-locate-fixed .la-locate-fixed__tick, .la-locate-fixed .la-locate-fixed__target, .la-locate-fixed .la-locate-fixed__fx-dot, .la-locate-fixed .la-locate-fixed__hole { animation: none !important; } }
`

export function LocateFixedIcon({ size = 24, animate, className, ...props }: LocateFixedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const holeId = `la-locate-fixed-hole-${uid}`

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
      <defs>
        <mask id={holeId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-locate-fixed__hole" cx="12" cy="12" r="2" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-locate-fixed__dial">
        <line className="la-locate-fixed__tick la-locate-fixed__w" x1="2" x2="5" y1="12" y2="12" />
        <line className="la-locate-fixed__tick la-locate-fixed__e" x1="19" x2="22" y1="12" y2="12" />
        <line className="la-locate-fixed__tick la-locate-fixed__n" x1="12" x2="12" y1="2" y2="5" />
        <line className="la-locate-fixed__tick la-locate-fixed__s" x1="12" x2="12" y1="19" y2="22" />
        <circle cx="12" cy="12" r="7" />
      </g>
      <circle className="la-locate-fixed__target" cx="12" cy="12" r="3" />
      <g className="la-locate-fixed__fx-dot">
        <circle className="la-locate-fixed__fx-dot-disc" cx="12" cy="12" r="4" fill="currentColor" stroke="none" mask={`url(#${holeId})`} />
      </g>
    </svg>
  )
}

export default LocateFixedIcon
