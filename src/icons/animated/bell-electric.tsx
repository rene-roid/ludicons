import type { SVGProps } from 'react'

export interface BellElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brrring: the terminal sparks, a pulse of current runs down the wire into the box, which kicks, and the gong
// buzzes in a frantic rattle while its sound wave is knocked out again and again, dying away.
const css = `
.la-bell-electric .la-bell-electric__gong { transform-box: view-box; transform-origin: 9px 16px; }
.la-bell-electric .la-bell-electric__terminal { transform-box: fill-box; transform-origin: center; }
.la-bell-electric .la-bell-electric__box { transform-box: view-box; transform-origin: 9px 22px; }
.la-bell-electric .la-bell-electric__wave { transform-box: view-box; transform-origin: 9px 9px; }
.la-bell-electric:hover .la-bell-electric__terminal, .la-bell-electric.la-on .la-bell-electric__terminal { animation: la-bell-electric-spark 1.1s both; }
.la-bell-electric:hover .la-bell-electric__wire, .la-bell-electric.la-on .la-bell-electric__wire { animation: la-bell-electric-current 1.1s both; }
.la-bell-electric:hover .la-bell-electric__box, .la-bell-electric.la-on .la-bell-electric__box { animation: la-bell-electric-kick 1.1s both; }
.la-bell-electric:hover .la-bell-electric__gong, .la-bell-electric.la-on .la-bell-electric__gong { animation: la-bell-electric-buzz 1.1s linear both; }
.la-bell-electric:hover .la-bell-electric__wave, .la-bell-electric.la-on .la-bell-electric__wave { animation: la-bell-electric-wave 1.1s both; }
@keyframes la-bell-electric-spark {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.18% { transform: scale(1.25); animation-timing-function: ease-in-out; }
  18.18% { transform: scale(.85); animation-timing-function: ease-in-out; }
  27.27%, 100% { transform: none; }
}
@keyframes la-bell-electric-current {
  0%, 6.36% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  27.27%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 2.1; }
}
@keyframes la-bell-electric-kick {
  0%, 23.64% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.18% { transform: scale(1.06, .88); animation-timing-function: ease-in-out; }
  36.36% { transform: scale(.97, 1.03); animation-timing-function: ease-in-out; }
  43.64%, 100% { transform: none; }
}
@keyframes la-bell-electric-buzz {
  0%, 26.36% { transform: none; }
  27.27% { transform: translate(0px, 0px) rotate(0deg); }
  30.36% { transform: translate(-0.45px, 0.26px) rotate(-2.83deg); }
  33.45% { transform: translate(0.8px, -0.45px) rotate(5deg); }
  36.55% { transform: translate(-0.8px, -0.45px) rotate(-5deg); }
  39.64% { transform: translate(0.8px, 0.45px) rotate(5deg); }
  42.73% { transform: translate(-0.8px, 0.45px) rotate(-5deg); }
  45.82% { transform: translate(0.8px, -0.45px) rotate(5deg); }
  48.91% { transform: translate(-0.8px, -0.45px) rotate(-5deg); }
  52% { transform: translate(0.77px, 0.43px) rotate(4.78deg); }
  55.09% { transform: translate(-0.67px, 0.38px) rotate(-4.19deg); }
  58.18% { transform: translate(0.58px, -0.32px) rotate(3.61deg); }
  61.27% { transform: translate(-0.49px, -0.27px) rotate(-3.05deg); }
  64.36% { transform: translate(0.4px, 0.23px) rotate(2.51deg); }
  67.45% { transform: translate(-0.32px, 0.18px) rotate(-2deg); }
  70.55% { transform: translate(0.24px, -0.14px) rotate(1.52deg); }
  73.64% { transform: translate(-0.17px, -0.1px) rotate(-1.07deg); }
  76.73% { transform: translate(0.11px, 0.06px) rotate(0.66deg); }
  79.82% { transform: translate(-0.05px, 0.03px) rotate(-0.31deg); }
  81.82%, 100% { transform: none; }
}
@keyframes la-bell-electric-wave {
  0% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  30% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  34.55% { transform: scale(0.8); opacity: 0.25; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.55% { transform: scale(1.06); opacity: 1; animation-timing-function: ease-in-out; }
  46.36% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  50.91% { transform: scale(0.84); opacity: 0.4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.91% { transform: scale(1.05); opacity: 1; animation-timing-function: ease-in-out; }
  61.82% { transform: none; opacity: 1; animation-timing-function: ease-in; }
  66.36% { transform: scale(0.9); opacity: 0.62; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76.36% { transform: scale(1.03); opacity: 1; animation-timing-function: ease-in-out; }
  86.36%, 100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-electric .la-bell-electric__gong, .la-bell-electric .la-bell-electric__terminal, .la-bell-electric .la-bell-electric__wire, .la-bell-electric .la-bell-electric__box, .la-bell-electric .la-bell-electric__wave { animation: none !important; } }
`

export function BellElectricIcon({ size = 24, animate, className, ...props }: BellElectricIconProps) {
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
      className={`la-bell-electric${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-bell-electric__wire" pathLength={1} d="M18.518 17.347A7 7 0 0 1 14 19" />
      <path className="la-bell-electric__wave" d="M18.8 4A11 11 0 0 1 20 9" />
      <g className="la-bell-electric__gong">
        <path d="M9 9h.01" />
        <circle cx="9" cy="9" r="7" />
      </g>
      <circle className="la-bell-electric__terminal" cx="20" cy="16" r="2" />
      <rect className="la-bell-electric__box" x="4" y="16" width="10" height="6" rx="2" />
    </svg>
  )
}

export default BellElectricIcon
