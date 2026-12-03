import type { SVGProps } from 'react'

export interface BarrelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cooper's work: the hoops slip loose toward the ends, rattling, and the staves splay out; then the top hoop
// and the bottom hoop are slammed back toward the belly one after the other, each squeezing the staves tight,
// and the barrel rings and settles.
const css = `
.la-barrel__staves { transform-box: view-box; transform-origin: 12px 12px; }
.la-barrel__hoop-t, .la-barrel__hoop-b { transform-box: fill-box; transform-origin: center; }
.la-barrel:hover .la-barrel__staves, .la-barrel.la-on .la-barrel__staves { animation: la-barrel-cinch 1.1s both; }
.la-barrel:hover .la-barrel__hoop-t, .la-barrel.la-on .la-barrel__hoop-t { animation: la-barrel-hoop-t 1.1s both; }
.la-barrel:hover .la-barrel__hoop-b, .la-barrel.la-on .la-barrel__hoop-b { animation: la-barrel-hoop-b 1.1s both; }
@keyframes la-barrel-cinch {
  0% { transform: none; animation-timing-function: ease-out; }
  22%, 31% { transform: scaleX(1.08); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: scaleX(.95); animation-timing-function: ease-out; }
  43% { transform: scaleX(.99); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: scaleX(.9); animation-timing-function: ease-out; }
  60% { transform: scaleX(1.04); animation-timing-function: ease-in-out; }
  72% { transform: scaleX(.98); animation-timing-function: ease-in-out; }
  84% { transform: scaleX(1.01); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-barrel-hoop-t {
  0% { transform: none; animation-timing-function: ease-out; }
  14% { transform: translateY(-1.5px) rotate(-9deg); animation-timing-function: ease-in-out; }
  22% { transform: translateY(-1.9px) rotate(8deg); animation-timing-function: ease-in-out; }
  31% { transform: translateY(-2px) rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  36% { transform: translateY(1px) scaleX(.96); animation-timing-function: ease-out; }
  52% { transform: translateY(.5px); animation-timing-function: ease-in-out; }
  70% { transform: translateY(-.2px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-barrel-hoop-b {
  0% { transform: none; animation-timing-function: ease-out; }
  14% { transform: translateY(1.5px) rotate(8deg); animation-timing-function: ease-in-out; }
  22% { transform: translateY(1.9px) rotate(-9deg); animation-timing-function: ease-in-out; }
  31%, 37% { transform: translateY(2px) rotate(3deg); animation-timing-function: ease-in-out; }
  43% { transform: translateY(2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: translateY(-1px) scaleX(.96); animation-timing-function: ease-out; }
  64% { transform: translateY(-.5px); animation-timing-function: ease-in-out; }
  80% { transform: translateY(.2px); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-barrel .la-barrel__staves, .la-barrel .la-barrel__hoop-t, .la-barrel .la-barrel__hoop-b { animation: none !important; } }
`

export function BarrelIcon({ size = 24, animate, className, ...props }: BarrelIconProps) {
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
      <g className="la-barrel__staves">
        <path d="M10.5 2a34.5 34.5 0 0 0 0 20" />
        <path d="M13.5 2a34.5 34.5 0 0 1 0 20" />
        <path d="M6.23 3.06a19 19 0 0 0 0 17.88A2 2 0 0 0 8 22h8a2 2 0 0 0 1.77-1.06 19 19 0 0 0 0-17.88A2 2 0 0 0 16 2H8a2 2 0 0 0-1.77 1.06" />
      </g>
      <path className="la-barrel__hoop-b" d="M4.67 17h14.67" />
      <path className="la-barrel__hoop-t" d="M4.67 7h14.67" />
    </svg>
  )
}

export default BarrelIcon
