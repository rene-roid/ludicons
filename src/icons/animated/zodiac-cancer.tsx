import type { SVGProps } from 'react'

export interface ZodiacCancerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The crab pinches: both claws gape wide, snap shut on each other, gape and snap once more, then relax.
// Each claw turns about its own round joint.
const css = `
.la-zodiac-cancer .la-zodiac-cancer__claw-a { transform-box: view-box; transform-origin: 6.5px 9.5px; }
.la-zodiac-cancer .la-zodiac-cancer__claw-b { transform-box: view-box; transform-origin: 17.5px 14.5px; }
.la-zodiac-cancer:hover .la-zodiac-cancer__claw-a, .la-zodiac-cancer.la-on .la-zodiac-cancer__claw-a { animation: la-zodiac-cancer-pinch 1050ms linear both; }
.la-zodiac-cancer:hover .la-zodiac-cancer__claw-b, .la-zodiac-cancer.la-on .la-zodiac-cancer__claw-b { animation: la-zodiac-cancer-pinch 1050ms linear both; }
@keyframes la-zodiac-cancer-pinch {
  0% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  17.14% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  25.71% { transform: rotate(17deg); animation-timing-function: linear; }
  35.24% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  49.52% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  58.1% { transform: rotate(17deg); animation-timing-function: linear; }
  70.48% { transform: rotate(17deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-cancer .la-zodiac-cancer__claw-a, .la-zodiac-cancer .la-zodiac-cancer__claw-b { animation: none !important; } }
`

export function ZodiacCancerIcon({ size = 24, animate, className, ...props }: ZodiacCancerIconProps) {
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
      className={`la-zodiac-cancer${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-cancer__claw-b">
        <path d="M21 14.5A9 6.5 0 0 1 5.5 19" />
        <circle cx="17.5" cy="14.5" r="3.5" />
      </g>
      <g className="la-zodiac-cancer__claw-a">
        <path d="M3 9.5A9 6.5 0 0 1 18.5 5" />
        <circle cx="6.5" cy="9.5" r="3.5" />
      </g>
    </svg>
  )
}

export default ZodiacCancerIcon
