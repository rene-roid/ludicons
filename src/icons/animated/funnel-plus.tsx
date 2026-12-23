import type { SVGProps } from 'react'

export interface FunnelPlusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// More, please: every push of the plus drops another ball into the funnel, one, two, three, and they run down the
// neck and out of the spout.
const css = `
.la-funnel-plus { overflow: visible; }
.la-funnel-plus .la-funnel-plus__fx-ball-1 { opacity: 0; }
.la-funnel-plus .la-funnel-plus__fx-ball-2 { opacity: 0; }
.la-funnel-plus .la-funnel-plus__fx-ball-3 { opacity: 0; }
.la-funnel-plus .la-funnel-plus__plus { transform-box: fill-box; transform-origin: center; }
.la-funnel-plus:hover .la-funnel-plus__funnel, .la-funnel-plus.la-on .la-funnel-plus__funnel { animation: la-funnel-plus-thud 1.2s both; }
.la-funnel-plus:hover .la-funnel-plus__plus, .la-funnel-plus.la-on .la-funnel-plus__plus { animation: la-funnel-plus-push 1.2s both; }
.la-funnel-plus:hover .la-funnel-plus__fx-ball-1, .la-funnel-plus.la-on .la-funnel-plus__fx-ball-1 { animation: la-funnel-plus-b1 1.2s both; }
.la-funnel-plus:hover .la-funnel-plus__fx-ball-2, .la-funnel-plus.la-on .la-funnel-plus__fx-ball-2 { animation: la-funnel-plus-b2 1.2s both; }
.la-funnel-plus:hover .la-funnel-plus__fx-ball-3, .la-funnel-plus.la-on .la-funnel-plus__fx-ball-3 { animation: la-funnel-plus-b3 1.2s both; }
@keyframes la-funnel-plus-thud {
  0% { transform: none; animation-timing-function: linear; }
  20% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { transform: none; animation-timing-function: linear; }
  39.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46.67% { transform: none; animation-timing-function: linear; }
  58.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-funnel-plus-push {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  5% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.17% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.17% { transform: none; animation-timing-function: linear; }
  38.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.33% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-funnel-plus-b1 {
  0% { opacity: 0; transform: translate(-4px, -14px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(-4px, -14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  20% { opacity: 1; transform: translate(-4px, 0); animation-timing-function: linear; }
  30% { opacity: 1; transform: translateY(7px); animation-timing-function: linear; }
  37.5% { opacity: 1; transform: translateY(13.5px); animation-timing-function: linear; }
  47.5% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-4px, -14px); }
}
@keyframes la-funnel-plus-b2 {
  0% { opacity: 0; transform: translate(0px, -14px); animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; transform: translate(0px, -14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  39.17% { opacity: 1; transform: translate(0px, 0); animation-timing-function: linear; }
  49.17% { opacity: 1; transform: translateY(7px); animation-timing-function: linear; }
  56.67% { opacity: 1; transform: translateY(13.5px); animation-timing-function: linear; }
  66.67% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  66.75% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, -14px); }
}
@keyframes la-funnel-plus-b3 {
  0% { opacity: 0; transform: translate(-4px, -14px); animation-timing-function: steps(1, end); }
  43.33% { opacity: 1; transform: translate(-4px, -14px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  58.33% { opacity: 1; transform: translate(-4px, 0); animation-timing-function: linear; }
  68.33% { opacity: 1; transform: translateY(7px); animation-timing-function: linear; }
  75.83% { opacity: 1; transform: translateY(13.5px); animation-timing-function: linear; }
  85.83% { opacity: 1; transform: translateY(23px); animation-timing-function: steps(1, end); }
  85.92% { opacity: 0; transform: translateY(23px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-4px, -14px); }
}
@media (prefers-reduced-motion: reduce) { .la-funnel-plus .la-funnel-plus__funnel, .la-funnel-plus .la-funnel-plus__plus, .la-funnel-plus .la-funnel-plus__fx-ball-1, .la-funnel-plus .la-funnel-plus__fx-ball-2, .la-funnel-plus .la-funnel-plus__fx-ball-3 { animation: none !important; } }
`

export function FunnelPlusIcon({ size = 24, animate, className, ...props }: FunnelPlusIconProps) {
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
      className={`la-funnel-plus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-funnel-plus__funnel" d="M13.354 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14v6a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341l1.218-1.348" />
      <g className="la-funnel-plus__plus">
        <path d="M16 6h6" />
        <path d="M19 3v6" />
      </g>
      <circle className="la-funnel-plus__fx-ball-1" fill="currentColor" stroke="none" cx="12" cy="6.9" r="2" />
      <circle className="la-funnel-plus__fx-ball-2" fill="currentColor" stroke="none" cx="12" cy="6.9" r="2" />
      <circle className="la-funnel-plus__fx-ball-3" fill="currentColor" stroke="none" cx="12" cy="6.9" r="2" />
    </svg>
  )
}

export default FunnelPlusIcon
