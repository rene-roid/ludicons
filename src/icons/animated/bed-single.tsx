import type { SVGProps } from 'react'

export interface BedSingleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast asleep: the bed swells slowly as the sleeper draws a deep breath, then a snore squashes it and rattles the frame, and two z's puff out and drift up and away.
const css = `
.la-bed-single { overflow: visible; }
.la-bed-single .la-bed-single__rattle { transform-box: view-box; transform-origin: 12px 20px; }
.la-bed-single .la-bed-single__breathe { transform-box: view-box; transform-origin: 12px 20px; }
.la-bed-single .la-bed-single__fx-z1, .la-bed-single .la-bed-single__fx-z2 { opacity: 0; transform-box: fill-box; transform-origin: 0% 100%; }
.la-bed-single:hover .la-bed-single__rattle, .la-bed-single.la-on .la-bed-single__rattle { animation: la-bed-single-rattle 1.15s ease-in-out both; }
.la-bed-single:hover .la-bed-single__breathe, .la-bed-single.la-on .la-bed-single__breathe { animation: la-bed-single-breathe 1.15s both; }
.la-bed-single:hover .la-bed-single__fx-z1, .la-bed-single.la-on .la-bed-single__fx-z1 { animation: la-bed-single-z1 1.15s both; }
.la-bed-single:hover .la-bed-single__fx-z2, .la-bed-single.la-on .la-bed-single__fx-z2 { animation: la-bed-single-z2 1.15s both; }
@keyframes la-bed-single-breathe {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.09% { transform: scale(.96, 1.17); animation-timing-function: ease-in-out; }
  33.04% { transform: scale(.955, 1.18); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.26% { transform: scale(1.05, .8); animation-timing-function: ease-in-out; }
  46.09% { transform: scale(.98, 1.08); animation-timing-function: ease-in-out; }
  53.04% { transform: scale(1.02, .95); animation-timing-function: ease-in-out; }
  60% { transform: scale(.995, 1.02); animation-timing-function: ease-in-out; }
  66.96%, 100% { transform: none; }
}
@keyframes la-bed-single-rattle {
  0%, 37.39% { transform: none; }
  40% { transform: rotate(-2.4deg); }
  42.61% { transform: rotate(2.4deg); }
  45.22% { transform: rotate(-2deg); }
  47.83% { transform: rotate(1.7deg); }
  50.87% { transform: rotate(-1.1deg); }
  53.91% { transform: rotate(.6deg); }
  57.39%, 100% { transform: none; }
}
@keyframes la-bed-single-z1 {
  0%, 38.26% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35% { opacity: 1; transform: translate(0.72px, -1.38px); animation-timing-function: linear; }
  55.65% { opacity: 1; transform: translate(2.04px, -3.91px) rotate(-8deg); animation-timing-function: ease-out; }
  64.35% { opacity: .7; transform: translate(2.4px, -4.6px) rotate(-12deg) scale(1.08); animation-timing-function: ease-in; }
  69.57%, 100% { opacity: 0; transform: translate(2.592px, -4.968px) rotate(-14deg) scale(1.12); }
}
@keyframes la-bed-single-z2 {
  0%, 55.65% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { opacity: 1; transform: translate(0.484px, -0.924px); animation-timing-function: linear; }
  73.04% { opacity: 1; transform: translate(1.364px, -2.604px) rotate(6deg); animation-timing-function: ease-out; }
  86.96% { opacity: .8; transform: translate(1.98px, -3.78px) rotate(10deg) scale(1.08); animation-timing-function: ease-in; }
  92.17%, 100% { opacity: 0; transform: translate(2.2px, -4.2px) rotate(12deg) scale(1.12); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-single .la-bed-single__rattle, .la-bed-single .la-bed-single__breathe, .la-bed-single .la-bed-single__fx-z1, .la-bed-single .la-bed-single__fx-z2 { animation: none !important; } }
`

export function BedSingleIcon({ size = 24, animate, className, ...props }: BedSingleIconProps) {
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
      className={`la-bed-single${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bed-single__rattle">

        <g className="la-bed-single__breathe">
          <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
          <path d="M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" />
          <path d="M3 18h18" />
        </g>
      </g>
      <path className="la-bed-single__fx-z1" strokeWidth={1.4} d="M20.6 3.2h2.2l-2.2 2.2h2.2" />
      <path className="la-bed-single__fx-z2" strokeWidth={1.6} d="M20.6 2.8h2.8l-2.8 2.8h2.8" />
    </svg>
  )
}

export default BedSingleIcon
