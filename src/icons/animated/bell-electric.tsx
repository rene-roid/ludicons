import type { SVGProps } from 'react'

export interface BellElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Brrring: the box clicks on, the striker on its arm draws back and then hammers the gong in a rapid volley
// (pivoting where the arm leaves the box); the gong jolts and the sound wave is knocked out with every hit,
// and the last blows die away.
const css = `
.la-bell-electric .la-bell-electric__striker { transform-box: view-box; transform-origin: 14px 19px; }
.la-bell-electric .la-bell-electric__gong { transform-box: view-box; transform-origin: 9px 16px; }
.la-bell-electric .la-bell-electric__box { transform-box: view-box; transform-origin: 9px 22px; }
.la-bell-electric .la-bell-electric__wave { transform-box: view-box; transform-origin: 9px 9px; }
.la-bell-electric:hover .la-bell-electric__striker, .la-bell-electric.la-on .la-bell-electric__striker { animation: la-bell-electric-hammer 1s linear both; }
.la-bell-electric:hover .la-bell-electric__gong, .la-bell-electric.la-on .la-bell-electric__gong { animation: la-bell-electric-gong 1s linear both; }
.la-bell-electric:hover .la-bell-electric__wave, .la-bell-electric.la-on .la-bell-electric__wave { animation: la-bell-electric-wave 1s linear both; }
.la-bell-electric:hover .la-bell-electric__box, .la-bell-electric.la-on .la-bell-electric__box { animation: la-bell-electric-kick 1s both; }
@keyframes la-bell-electric-hammer {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18% { transform: rotate(-19deg); }
  20.8% { transform: rotate(-4deg); }
  23.6% { transform: rotate(-19deg); }
  26.4% { transform: rotate(-4deg); }
  29.2% { transform: rotate(-19deg); }
  32% { transform: rotate(-4deg); }
  34.8% { transform: rotate(-19deg); }
  37.6% { transform: rotate(-4deg); }
  40.4% { transform: rotate(-19deg); }
  43.2% { transform: rotate(-4deg); }
  46% { transform: rotate(-19deg); }
  48.8% { transform: rotate(-4deg); }
  51.6% { transform: rotate(-17.1deg); }
  54.4% { transform: rotate(-3.6deg); }
  57.2% { transform: rotate(-14.25deg); }
  60% { transform: rotate(-3deg); }
  62.8% { transform: rotate(-10.45deg); }
  65.6% { transform: rotate(-2.2deg); }
  68.4% { transform: rotate(-6.65deg); }
  71.2% { transform: rotate(2.5deg); }
  74%, 100% { transform: none; }
}
@keyframes la-bell-electric-gong {
  0% { transform: none; }
  18% { transform: none; }
  19.2% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  21.4% { transform: translate(0.2px, 0px) rotate(1deg); }
  23.6% { transform: none; }
  24.8% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  27% { transform: translate(0.2px, 0px) rotate(1deg); }
  29.2% { transform: none; }
  30.4% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  32.6% { transform: translate(0.2px, 0px) rotate(1deg); }
  34.8% { transform: none; }
  36% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  38.2% { transform: translate(0.2px, 0px) rotate(1deg); }
  40.4% { transform: none; }
  41.6% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  43.8% { transform: translate(0.2px, 0px) rotate(1deg); }
  46% { transform: none; }
  47.2% { transform: translate(-0.6px, -0.2px) rotate(-3deg); }
  49.4% { transform: translate(0.2px, 0px) rotate(1deg); }
  51.6% { transform: none; }
  52.8% { transform: translate(-0.54px, -0.18px) rotate(-2.7deg); }
  55% { transform: translate(0.18px, 0px) rotate(0.9deg); }
  57.2% { transform: none; }
  58.4% { transform: translate(-0.45px, -0.15px) rotate(-2.25deg); }
  60.6% { transform: translate(0.15px, 0px) rotate(0.75deg); }
  62.8% { transform: none; }
  64% { transform: translate(-0.33px, -0.11px) rotate(-1.65deg); }
  66.2% { transform: translate(0.11px, 0px) rotate(0.55deg); }
  68.4% { transform: none; }
  69.6% { transform: translate(-0.21px, -0.07px) rotate(-1.05deg); }
  71.8% { transform: translate(0.07px, 0px) rotate(0.35deg); }
  74%, 100% { transform: none; }
}
@keyframes la-bell-electric-wave {
  0% { transform: none; }
  18% { transform: none; }
  19.6% { transform: scale(1.07) rotate(3deg); }
  23.6% { transform: none; }
  25.2% { transform: scale(1.07) rotate(3deg); }
  29.2% { transform: none; }
  30.8% { transform: scale(1.07) rotate(3deg); }
  34.8% { transform: none; }
  36.4% { transform: scale(1.07) rotate(3deg); }
  40.4% { transform: none; }
  42% { transform: scale(1.07) rotate(3deg); }
  46% { transform: none; }
  47.6% { transform: scale(1.07) rotate(3deg); }
  51.6% { transform: none; }
  53.2% { transform: scale(1.06) rotate(2.7deg); }
  57.2% { transform: none; }
  58.8% { transform: scale(1.05) rotate(2.25deg); }
  62.8% { transform: none; }
  64.4% { transform: scale(1.04) rotate(1.65deg); }
  68.4% { transform: none; }
  70% { transform: scale(1.02) rotate(1.05deg); }
  74%, 100% { transform: none; }
}
@keyframes la-bell-electric-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6% { transform: scale(1.06, .86); animation-timing-function: ease-in-out; }
  15% { transform: scale(.97, 1.04); animation-timing-function: ease-in-out; }
  23%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bell-electric .la-bell-electric__striker, .la-bell-electric .la-bell-electric__gong, .la-bell-electric .la-bell-electric__wave, .la-bell-electric .la-bell-electric__box { animation: none !important; } }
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
      <g className="la-bell-electric__striker">
        <path d="M18.518 17.347A7 7 0 0 1 14 19" />
        <circle cx="20" cy="16" r="2" />
      </g>
      <path className="la-bell-electric__wave" d="M18.8 4A11 11 0 0 1 20 9" />
      <g className="la-bell-electric__gong">
        <path d="M9 9h.01" />
        <circle cx="9" cy="9" r="7" />
      </g>
      <rect className="la-bell-electric__box" x="4" y="16" width="10" height="6" rx="2" />
    </svg>
  )
}

export default BellElectricIcon
