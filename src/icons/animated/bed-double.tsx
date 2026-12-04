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
.la-bed-double:hover .la-bed-double__rattle, .la-bed-double.la-on .la-bed-double__rattle { animation: la-bed-double-rattle 1.2s ease-in-out both; }
.la-bed-double:hover .la-bed-double__breathe, .la-bed-double.la-on .la-bed-double__breathe { animation: la-bed-double-breathe 1.2s both; }
.la-bed-double:hover .la-bed-double__fx-z1, .la-bed-double.la-on .la-bed-double__fx-z1 { animation: la-bed-double-z1 1.2s both; }
.la-bed-double:hover .la-bed-double__fx-z2, .la-bed-double.la-on .la-bed-double__fx-z2 { animation: la-bed-double-z2 1.2s both; }
@keyframes la-bed-double-breathe {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.67% { transform: scale(.97, 1.13); animation-timing-function: ease-in-out; }
  41.67% { transform: scale(.96, 1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { transform: scale(1.04, .86); animation-timing-function: ease-in-out; }
  58.33% { transform: scale(.99, 1.04); animation-timing-function: ease-in-out; }
  68.33% { transform: scale(1.01, .98); animation-timing-function: ease-in-out; }
  78.33%, 100% { transform: none; }
}
@keyframes la-bed-double-rattle {
  0%, 46.67% { transform: none; }
  49.17% { transform: rotate(-2.2deg); }
  51.67% { transform: rotate(2.2deg); }
  54.17% { transform: rotate(-1.8deg); }
  56.67% { transform: rotate(1.6deg); }
  59.58% { transform: rotate(-1deg); }
  62.5% { transform: rotate(.6deg); }
  65.83%, 100% { transform: none; }
}
@keyframes la-bed-double-z1 {
  0%, 46.67% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.5% { opacity: 1; transform: translate(0.748px, -1.1px); animation-timing-function: linear; }
  63.33% { opacity: 1; transform: translate(2.108px, -3.1px) rotate(-7.2deg); animation-timing-function: ease-out; }
  76.67% { opacity: .8; transform: translate(3.06px, -4.5px) rotate(-12deg) scale(1.08); animation-timing-function: ease-in; }
  81.67%, 100% { opacity: 0; transform: translate(3.4px, -5px) rotate(-14.4deg) scale(1.12); }
}
@keyframes la-bed-double-z2 {
  0%, 64.17% { opacity: 0; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70% { opacity: 1; transform: translate(0.66px, -1.012px); animation-timing-function: linear; }
  80.83% { opacity: 1; transform: translate(1.86px, -2.852px) rotate(6deg); animation-timing-function: ease-out; }
  94.17% { opacity: .8; transform: translate(2.7px, -4.14px) rotate(10deg) scale(1.08); animation-timing-function: ease-in; }
  99.17%, 100% { opacity: 0; transform: translate(3px, -4.6px) rotate(12deg) scale(1.12); }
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
      <path className="la-bed-double__fx-z1" strokeWidth={1.25} d="M20 1.4h2.2l-2.2 2.2h2.2" />
      <path className="la-bed-double__fx-z2" strokeWidth={1.5} d="M20 1h2.8l-2.8 2.8h2.8" />
    </svg>
  )
}

export default BedDoubleIcon
