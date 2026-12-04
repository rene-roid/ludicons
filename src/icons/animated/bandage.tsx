import type { SVGProps } from 'react'

export interface BandageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Putting on a plaster: it is peeled up by its right end and lifted clear of the skin, held there at a tilt
// while it is lined up, then lowered: the left end sticks first, the rest is smoothed down onto the skin with a
// slap, and a thumb presses it flat twice so it stays stuck. Held above the skin is the story, so overflow is
// visible.
const css = `
.la-bandage { overflow: visible; }
.la-bandage .la-bandage__strip { transform-box: view-box; transform-origin: 4px 12px; }
.la-bandage:hover .la-bandage__strip, .la-bandage.la-on .la-bandage__strip { animation: la-bandage-place 1.2s both; }
@keyframes la-bandage-place {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-11deg) scaleX(.95); animation-timing-function: ease-in-out; }
  24% { transform: translate(.5px, -3.5px) rotate(-13deg) scaleX(.97); animation-timing-function: ease-in-out; }
  31% { transform: translate(-.5px, -3px) rotate(-15deg); animation-timing-function: ease-in-out; }
  37% { transform: translate(0, -3.5px) rotate(-13deg); animation-timing-function: cubic-bezier(.45, 0, .7, .8); }
  46% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54% { transform: rotate(1deg) scale(1.01, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61% { transform: scale(1, 1.03); animation-timing-function: ease-in-out; }
  67% { transform: scale(1.015, .9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: scale(1, 1.03); animation-timing-function: ease-in-out; }
  80% { transform: scale(1.01, .93); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  88% { transform: scale(1, 1.01); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bandage .la-bandage__strip { animation: none !important; } }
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
      <g className="la-bandage__strip">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M18 6v12" />
        <path d="M6 6v12" />
        <path d="M10 10.01h.01" />
        <path d="M10 14.01h.01" />
        <path d="M14 10.01h.01" />
        <path d="M14 14.01h.01" />
      </g>
    </svg>
  )
}

export default BandageIcon
