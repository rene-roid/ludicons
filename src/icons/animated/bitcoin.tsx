import type { SVGProps } from 'react'

export interface BitcoinIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mined: a pickaxe swings in from the top-right, winds up and strikes the coin's upper-right shoulder twice; each blow
// knocks the coin back and tilts it away from the hit while sparks fly off to the right. The pickaxe swings away, and the
// freshly mined coin hops out and lands back at rest as a glint flashes at its top-right.
const css = `
.la-bitcoin { overflow: visible; }
.la-bitcoin__coin { transform-box: view-box; transform-origin: 12px 22px; }
.la-bitcoin__knock { transform-box: fill-box; transform-origin: center; }
.la-bitcoin__fx-pick, .la-bitcoin__fx-spark, .la-bitcoin__fx-glint { opacity: 0; }
.la-bitcoin__fx-pick { transform-box: view-box; transform-origin: 24.83px 5.97px; }
.la-bitcoin__fx-glint { transform-box: fill-box; transform-origin: center; }
.la-bitcoin:hover .la-bitcoin__fx-pick, .la-bitcoin.la-on .la-bitcoin__fx-pick { animation: la-bitcoin-swing 1.25s both; }
.la-bitcoin:hover .la-bitcoin__knock, .la-bitcoin.la-on .la-bitcoin__knock { animation: la-bitcoin-knock 1.25s both; }
.la-bitcoin:hover .la-bitcoin__coin, .la-bitcoin.la-on .la-bitcoin__coin { animation: la-bitcoin-hop 1.25s both; }
.la-bitcoin:hover .la-bitcoin__fx-spark, .la-bitcoin.la-on .la-bitcoin__fx-spark { animation: la-bitcoin-spark 1.25s ease-out both; }
.la-bitcoin:hover .la-bitcoin__fx-glint, .la-bitcoin.la-on .la-bitcoin__fx-glint { animation: la-bitcoin-glint 1.25s both; }
/* the pickaxe pivots on the hand (24.83 5.97); rotate(0) is the strike pose, with the lower point on the coin's shoulder */
@keyframes la-bitcoin-swing {
  0%   { opacity: 0; transform: rotate(66deg); animation-timing-function: ease-out; }
  8%   { opacity: 1; transform: rotate(42deg); animation-timing-function: ease-in-out; }
  18%  { opacity: 1; transform: rotate(56deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  26%  { opacity: 1; transform: none; animation-timing-function: ease-out; }
  35%  { opacity: 1; transform: rotate(34deg); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  43%  { opacity: 1; transform: none; animation-timing-function: ease-out; }
  48%  { opacity: 1; transform: rotate(8deg); animation-timing-function: ease-in; }
  58%  { opacity: 1; transform: rotate(52deg); }
  66%, 100% { opacity: 0; transform: rotate(68deg); }
}
/* each blow knocks the coin down-left and tilts it away from the hit, then it rocks back */
@keyframes la-bitcoin-knock {
  0%, 26% { transform: none; animation-timing-function: ease-out; }
  29%  { transform: translate(-.7px, .5px) rotate(-6deg); animation-timing-function: ease-in-out; }
  35%  { transform: translate(.15px, -.1px) rotate(1.5deg); animation-timing-function: ease-in-out; }
  40%, 43% { transform: none; animation-timing-function: ease-out; }
  46%  { transform: translate(-.8px, .6px) rotate(-7deg); animation-timing-function: ease-in-out; }
  52%  { transform: translate(.2px, -.1px) rotate(2deg); animation-timing-function: ease-in-out; }
  58%, 100% { transform: none; }
}
/* freshly mined, the coin hops out of the rock and lands back at rest */
@keyframes la-bitcoin-hop {
  0%, 58% { transform: none; animation-timing-function: ease-in-out; }
  63%  { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%  { transform: translateY(-2.6px) scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83%  { transform: none; animation-timing-function: ease-out; }
  89%  { transform: translateY(-.6px); animation-timing-function: ease-in; }
  95%, 100% { transform: none; }
}
/* sparks shoot out from the hit point, once per blow */
@keyframes la-bitcoin-spark {
  0%, 25.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  27%  { opacity: 1; }
  33%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  40%  { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
  40.1%, 42.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.05; }
  44%  { opacity: 1; }
  50%  { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  57%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
/* one bright glint at the coin's top-right, gone as it lands */
@keyframes la-bitcoin-glint {
  0%, 72% { opacity: 0; transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%  { opacity: 1; }
  80%  { opacity: 1; transform: scale(1.15) rotate(30deg); animation-timing-function: ease-in-out; }
  86%  { opacity: 1; transform: scale(.85) rotate(55deg); animation-timing-function: ease-in; }
  92%, 100% { opacity: 0; transform: scale(0) rotate(80deg); }
}
@media (prefers-reduced-motion: reduce) { .la-bitcoin .la-bitcoin__coin, .la-bitcoin .la-bitcoin__knock, .la-bitcoin .la-bitcoin__fx-pick, .la-bitcoin .la-bitcoin__fx-spark, .la-bitcoin .la-bitcoin__fx-glint { animation: none !important; } }
`

export function BitcoinIcon({ size = 24, animate, className, ...props }: BitcoinIconProps) {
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
      className={`la-bitcoin${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bitcoin__coin">
        <g className="la-bitcoin__knock">
          <path d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727" />
        </g>
      </g>
      {/* pickaxe, sparks and glint: only exist while animating */}
      <g className="la-bitcoin__fx-pick">
        <g transform="translate(18.77 2.47) rotate(30)">
          <path className="la-bitcoin__fx-pick-handle" d="M.3 0H7" />
          <path className="la-bitcoin__fx-pick-head" fill="currentColor" strokeWidth={1} d="M1.3-3.5Q-2.6 0 1.3 3.5Q-.8 0 1.3-3.5Z" />
        </g>
      </g>
      <path className="la-bitcoin__fx-spark" pathLength={1} strokeWidth={1.75} d="M20.1 7.2l3 .9" />
      <path className="la-bitcoin__fx-spark" pathLength={1} strokeWidth={1.75} d="M19.9 9.8l2.4 2.4" />
      <path className="la-bitcoin__fx-glint" fill="currentColor" strokeWidth={1} d="M20.5 1.5Q20.9 3.1 22.5 3.5Q20.9 3.9 20.5 5.5Q20.1 3.9 18.5 3.5Q20.1 3.1 20.5 1.5Z" />
    </svg>
  )
}

export default BitcoinIcon
