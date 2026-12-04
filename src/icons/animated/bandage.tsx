import type { SVGProps } from 'react'

export interface BandageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Putting on a plaster: it is peeled up by its right end and lifted off the skin toward you, held there at a
// tilt while it is lined up, then lowered: the left end sticks first, the right end is smoothed down onto the
// skin with a slap, and a thumb presses it down once so it stays stuck. Held above the skin is the story, so
// overflow is visible.
const css = `
.la-bandage { overflow: visible; }
.la-bandage .la-bandage__lift { transform-box: view-box; transform-origin: 12px 12px; }
.la-bandage .la-bandage__strip { transform-box: view-box; transform-origin: 4px 12px; }
.la-bandage:hover .la-bandage__lift, .la-bandage.la-on .la-bandage__lift { animation: la-bandage-lift 1.2s both; }
.la-bandage:hover .la-bandage__strip, .la-bandage.la-on .la-bandage__strip { animation: la-bandage-lay 1.2s both; }
@keyframes la-bandage-lift {
  0%, 8% { transform: none; animation-timing-function: ease-in-out; }
  24% { transform: translateY(-1.5px) scale(1.12); animation-timing-function: ease-in-out; }
  31% { transform: translateY(-1px) scale(1.1); animation-timing-function: ease-in-out; }
  37% { transform: translateY(-1.5px) scale(1.12); animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  54% { transform: scale(.96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: scale(1.015); animation-timing-function: ease-in-out; }
  67% { transform: none; animation-timing-function: ease-in-out; }
  74% { transform: scale(.96); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82% { transform: scale(1.01); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-bandage-lay {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-11deg) scaleX(.95); animation-timing-function: ease-in-out; }
  24% { transform: rotate(-13deg) scaleX(.97); animation-timing-function: ease-in-out; }
  31% { transform: rotate(-16deg); animation-timing-function: ease-in-out; }
  37% { transform: rotate(-13deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: rotate(1.5deg); animation-timing-function: ease-in-out; }
  61% { transform: rotate(-.5deg); animation-timing-function: ease-in-out; }
  67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bandage .la-bandage__lift, .la-bandage .la-bandage__strip { animation: none !important; } }
`

export function BandageIcon({ size = 24, animate, className, ...props }: BandageIconProps) {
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
      className={`la-bandage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bandage__lift">
        <g className="la-bandage__strip">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <path d="M18 6v12" />
          <path d="M6 6v12" />
          <path d="M10 10.01h.01" />
          <path d="M10 14.01h.01" />
          <path d="M14 10.01h.01" />
          <path d="M14 14.01h.01" />
        </g>
      </g>
    </svg>
  )
}

export default BandageIcon
