import type { SVGProps } from 'react'

export interface ZodiacLibraIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The scales weigh: the beam tips hard to the right, swings over to the left, then finds its balance and comes to
// rest level over its base.
const css = `
.la-zodiac-libra .la-zodiac-libra__beam { transform-box: view-box; transform-origin: 12px 15px; }
.la-zodiac-libra:hover .la-zodiac-libra__beam, .la-zodiac-libra.la-on .la-zodiac-libra__beam { animation: la-zodiac-libra-beam 1200ms linear both; }
@keyframes la-zodiac-libra-beam {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20.83% { transform: translateY(-1.6px) rotate(15deg); animation-timing-function: ease-in-out; }
  27.5% { transform: translateY(-1.6px) rotate(15deg); animation-timing-function: ease-in-out; }
  50% { transform: translateY(-1.5px) rotate(-13deg); animation-timing-function: ease-in-out; }
  55.83% { transform: translateY(-1.5px) rotate(-13deg); animation-timing-function: ease-in-out; }
  74.17% { transform: translateY(-.7px) rotate(6deg); animation-timing-function: ease-in-out; }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-libra .la-zodiac-libra__beam { animation: none !important; } }
`

export function ZodiacLibraIcon({ size = 24, animate, className, ...props }: ZodiacLibraIconProps) {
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
      className={`la-zodiac-libra${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-libra__beam" d="M3 16h6.857c.162-.012.19-.323.038-.38a6 6 0 1 1 4.212 0c-.153.057-.125.368.038.38H21" />
      <path d="M3 20h18" />
    </svg>
  )
}

export default ZodiacLibraIcon
