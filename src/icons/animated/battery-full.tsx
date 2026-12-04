import type { SVGProps } from 'react'

export interface BatteryFullIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full to the brim: the three bars crouch, then a wave of charge surges through them from left to right,
// each one stretching up against the walls, and a second, bigger wave right after; there is no room left, so
// the terminal pops out like a cork and the whole battery hops for joy, lands and settles.
const css = `
.la-battery-full__cell { transform-box: view-box; transform-origin: 12px 18px; }
.la-battery-full__nub { transform-box: fill-box; transform-origin: 0% 50%; }
.la-battery-full__bar-0, .la-battery-full__bar-1, .la-battery-full__bar-2 { transform-box: fill-box; transform-origin: center; }
.la-battery-full:hover .la-battery-full__cell, .la-battery-full.la-on .la-battery-full__cell { animation: la-battery-full-hop 1.2s both; }
.la-battery-full:hover .la-battery-full__nub, .la-battery-full.la-on .la-battery-full__nub { animation: la-battery-full-pop 1.2s both; }
.la-battery-full:hover .la-battery-full__bar-0, .la-battery-full.la-on .la-battery-full__bar-0 { animation: la-battery-full-brim 1.2s 0ms both; }
.la-battery-full:hover .la-battery-full__bar-1, .la-battery-full.la-on .la-battery-full__bar-1 { animation: la-battery-full-brim 1.2s 70ms both; }
.la-battery-full:hover .la-battery-full__bar-2, .la-battery-full.la-on .la-battery-full__bar-2 { animation: la-battery-full-brim 1.2s 140ms both; }
@keyframes la-battery-full-brim {
  0% { transform: none; animation-timing-function: ease-in-out; }
  8% { transform: scaleY(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17% { transform: scaleY(1.45); animation-timing-function: ease-in-out; }
  25% { transform: scaleY(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { transform: scaleY(1.55); animation-timing-function: ease-in-out; }
  43% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  50% { transform: scaleY(1.08); animation-timing-function: ease-in-out; }
  57%, 100% { transform: none; }
}
@keyframes la-battery-full-pop {
  0%, 42% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47% { transform: translateX(.8px) scaleY(1.35); animation-timing-function: ease-in-out; }
  55% { transform: translateX(-.3px) scaleY(.9); animation-timing-function: ease-in-out; }
  62%, 100% { transform: none; }
}
@keyframes la-battery-full-hop {
  0%, 45% { transform: none; animation-timing-function: ease-in-out; }
  50% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: translateY(-3px) rotate(-4deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  69% { transform: translateY(.5px) rotate(1deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  76% { transform: translateY(-.9px) rotate(-1deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83% { transform: translateY(.2px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-full .la-battery-full__cell, .la-battery-full .la-battery-full__nub, .la-battery-full .la-battery-full__bar-0, .la-battery-full .la-battery-full__bar-1, .la-battery-full .la-battery-full__bar-2 { animation: none !important; } }
`

export function BatteryFullIcon({ size = 24, animate, className, ...props }: BatteryFullIconProps) {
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
      className={`la-battery-full${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-battery-full__cell">
        <path className="la-battery-full__bar-1" d="M10 10v4" />
        <path className="la-battery-full__bar-2" d="M14 10v4" />
        <path className="la-battery-full__nub" d="M22 14v-4" />
        <path className="la-battery-full__bar-0" d="M6 10v4" />
        <rect x="2" y="6" width="16" height="12" rx="2" />
      </g>
    </svg>
  )
}

export default BatteryFullIcon
