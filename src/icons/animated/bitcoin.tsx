import type { SVGProps } from 'react'

export interface BitcoinIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mined: a pickaxe swings in from the top right and strikes the coin twice, with sparks flying off the hit; then it
// swings away and a glint twinkles where it struck.
const css = `
.la-bitcoin { overflow: visible; }
.la-bitcoin .la-bitcoin__fx-pick, .la-bitcoin .la-bitcoin__fx-spark { opacity: 0; }
.la-bitcoin .la-bitcoin__fx-glint { transform: scale(0); }
.la-bitcoin .la-bitcoin__knock { transform-box: fill-box; transform-origin: center; }
.la-bitcoin .la-bitcoin__fx-pick { transform-box: view-box; transform-origin: 24.83px 5.97px; }
.la-bitcoin .la-bitcoin__fx-glint { transform-box: view-box; transform-origin: 20.5px 3.5px; }
.la-bitcoin:hover .la-bitcoin__fx-pick, .la-bitcoin.la-on .la-bitcoin__fx-pick { animation: la-bitcoin-pick 1.1s both; }
.la-bitcoin:hover .la-bitcoin__knock, .la-bitcoin.la-on .la-bitcoin__knock { animation: la-bitcoin-knock 1.1s both; }
.la-bitcoin:hover .la-bitcoin__fx-spark, .la-bitcoin.la-on .la-bitcoin__fx-spark { animation: la-bitcoin-spark 1.1s both; }
.la-bitcoin:hover .la-bitcoin__fx-glint, .la-bitcoin.la-on .la-bitcoin__fx-glint { animation: la-bitcoin-glint 1.1s both; }
@keyframes la-bitcoin-pick {
  0% { opacity: 0; transform: rotate(66deg) scale(0); animation-timing-function: steps(1, end); }
  0.91% { opacity: 1; transform: rotate(66deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.36% { opacity: 1; transform: rotate(50deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27.27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.09% { opacity: 1; transform: rotate(38deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  70.91% { opacity: 1; transform: rotate(60deg) scale(0); animation-timing-function: steps(1, end); }
  71.36%, 100% { opacity: 0; transform: rotate(60deg) scale(0); }
}
@keyframes la-bitcoin-knock {
  0%, 27.27% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.91% { transform: translate(-.6px, .4px) rotate(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  39.09%, 49.09% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.73% { transform: translate(-.6px, .4px) rotate(-4deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  72.73%, 100% { transform: none; }
}
@keyframes la-bitcoin-spark {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  27.27% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  40.45% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  49.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.73% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; animation-timing-function: steps(1, end); }
  63.18%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.1; }
}
@keyframes la-bitcoin-glint {
  0%, 67.27% { transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  80.91% { transform: scale(1.1) rotate(45deg); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  97.27%, 100% { transform: scale(0) rotate(90deg); }
}
@media (prefers-reduced-motion: reduce) { .la-bitcoin .la-bitcoin__fx-pick, .la-bitcoin .la-bitcoin__knock, .la-bitcoin .la-bitcoin__fx-spark, .la-bitcoin .la-bitcoin__fx-glint { animation: none !important; } }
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
      <g className="la-bitcoin__knock">
        <path d="M10 20v2" />
        <path d="M10 2v2" />
        <path d="M14 20v2" />
        <path d="M14 2v2" />
        <path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" />
      </g>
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
