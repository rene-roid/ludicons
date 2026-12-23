import type { SVGProps } from 'react'

export interface ZodiacSagittariusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The archer shoots: the arrow is drawn back against the bow, held, and loosed out of the top-right corner at full
// size (leaving the frame is the shot) while the bow kicks forward; then a fresh arrow is nocked from below.
const css = `
.la-zodiac-sagittarius { overflow: visible; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__arrow, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__arrow { animation: la-zodiac-sagittarius-arrow 1060ms linear both; }
.la-zodiac-sagittarius:hover .la-zodiac-sagittarius__bow, .la-zodiac-sagittarius.la-on .la-zodiac-sagittarius__bow { animation: la-zodiac-sagittarius-bow 1060ms linear both; }
@keyframes la-zodiac-sagittarius-arrow {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  28.3%, 39.62% { transform: translate(-2px,2px); opacity: 1; animation-timing-function: cubic-bezier(.6,0,1,.7); }
  50.94% { transform: translate(15px,-15px); opacity: 1; animation-timing-function: steps(1, end); }
  51.42% { transform: translate(-2px,2px); opacity: 0; animation-timing-function: steps(1, end); }
  60.38% { transform: translate(-2px,2px); opacity: 1; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  94.34%, 100% { transform: none; opacity: 1; }
}
@keyframes la-zodiac-sagittarius-bow {
  0% { transform: none; animation-timing-function: cubic-bezier(.4,0,.3,1); }
  28.3%, 40.57% { transform: translate(1.4px,-1.4px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  47.17% { transform: translate(-2px,2px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  71.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-sagittarius .la-zodiac-sagittarius__arrow, .la-zodiac-sagittarius .la-zodiac-sagittarius__bow { animation: none !important; } }
`

export function ZodiacSagittariusIcon({ size = 24, animate, className, ...props }: ZodiacSagittariusIconProps) {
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
      className={`la-zodiac-sagittarius${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-sagittarius__arrow">
        <path d="M15 3h6v6" />
        <path d="M21 3 3 21" />
      </g>
      <path className="la-zodiac-sagittarius__bow" d="m9 9 6 6" />
    </svg>
  )
}

export default ZodiacSagittariusIcon
