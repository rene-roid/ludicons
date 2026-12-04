import type { SVGProps } from 'react'

export interface BedDoubleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fast asleep: the bed swells slowly as the sleeper draws a deep breath, then a snore squashes it and rattles the frame, and two z's puff out and drift up and away.
const css = `
.la-bed-double { overflow: visible; }
.la-bed-double .la-bed-double__rattle { transform-box: view-box; transform-origin: 12px 20px; }
.la-bed-double .la-bed-double__breathe { transform-box: view-box; transform-origin: 12px 20px; }
.la-bed-double .la-bed-double__fx-z1, .la-bed-double .la-bed-double__fx-z2 { opacity: 0; transform-box: fill-box; transform-origin: 0% 100%; }
.la-bed-double:hover .la-bed-double__rattle, .la-bed-double.la-on .la-bed-double__rattle { animation: la-bed-double-rattle 1.15s ease-in-out both; }
.la-bed-double:hover .la-bed-double__breathe, .la-bed-double.la-on .la-bed-double__breathe { animation: la-bed-double-breathe 1.15s both; }
.la-bed-double:hover .la-bed-double__fx-z1, .la-bed-double.la-on .la-bed-double__fx-z1 { animation: la-bed-double-z1 1.15s both; }
.la-bed-double:hover .la-bed-double__fx-z2, .la-bed-double.la-on .la-bed-double__fx-z2 { animation: la-bed-double-z2 1.15s both; }
@keyframes la-bed-double-breathe {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  26.09% { transform: scale(.96, 1.17); animation-timing-function: ease-in-out; }
  33.04% { transform: scale(.955, 1.18); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.26% { transform: scale(1.05, .8); animation-timing-function: ease-in-out; }
  46.09% { transform: scale(.98, 1.08); animation-timing-function: ease-in-out; }
  53.04% { transform: scale(1.02, .95); animation-timing-function: ease-in-out; }
  60% { transform: scale(.995, 1.02); animation-timing-function: ease-in-out; }
  66.96%, 100% { transform: none; }
}
@keyframes la-bed-double-rattle {
  0%, 37.39% { transform: none; }
  40% { transform: rotate(-2.4deg); }
  42.61% { transform: rotate(2.4deg); }
  45.22% { transform: rotate(-2deg); }
  47.83% { transform: rotate(1.7deg); }
  50.87% { transform: rotate(-1.1deg); }
  53.91% { transform: rotate(.6deg); }
  57.39%, 100% { transform: none; }
}
@keyframes la-bed-double-z1 {
  0%, 38.26% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.35% { opacity: 1; transform: translate(0.78px, -1.2px); animation-timing-function: linear; }
  55.65% { opacity: 1; transform: translate(2.21px, -3.4px) rotate(-8deg); animation-timing-function: ease-out; }
  64.35% { opacity: .7; transform: translate(2.6px, -4px) rotate(-12deg) scale(1.08); animation-timing-function: ease-in; }
  69.57%, 100% { opacity: 0; transform: translate(2.808px, -4.32px) rotate(-14deg) scale(1.12); }
}
@keyframes la-bed-double-z2 {
  0%, 55.65% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.74% { opacity: 1; transform: translate(0.528px, -0.836px); animation-timing-function: linear; }
  73.04% { opacity: 1; transform: translate(1.488px, -2.356px) rotate(6deg); animation-timing-function: ease-out; }
  86.96% { opacity: .8; transform: translate(2.16px, -3.42px) rotate(10deg) scale(1.08); animation-timing-function: ease-in; }
  92.17%, 100% { opacity: 0; transform: translate(2.4px, -3.8px) rotate(12deg) scale(1.12); }
}
@media (prefers-reduced-motion: reduce) { .la-bed-double .la-bed-double__rattle, .la-bed-double .la-bed-double__breathe, .la-bed-double .la-bed-double__fx-z1, .la-bed-double .la-bed-double__fx-z2 { animation: none !important; } }
`

export function BedDoubleIcon({ size = 24, animate, className, ...props }: BedDoubleIconProps) {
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
      className={`la-bed-double${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bed-double__rattle">

        <g className="la-bed-double__breathe">
          <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" />
          <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" />
          <path d="M12 4v6" />
          <path d="M2 18h20" />
        </g>
      </g>
      <path className="la-bed-double__fx-z1" strokeWidth={1.4} d="M20 1.4h2.2l-2.2 2.2h2.2" />
      <path className="la-bed-double__fx-z2" strokeWidth={1.6} d="M20 1h2.8l-2.8 2.8h2.8" />
    </svg>
  )
}

export default BedDoubleIcon
