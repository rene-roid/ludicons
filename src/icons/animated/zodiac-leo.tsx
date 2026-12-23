import type { SVGProps } from 'react'

export interface ZodiacLeoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The lion tosses its mane: the great loop leans back over the head, is flung forward, hangs there, and falls back
// into place, while the head lifts and the tail swings the other way.
const css = `
.la-zodiac-leo .la-zodiac-leo__mane { transform-box: view-box; transform-origin: 10px 16px; }
.la-zodiac-leo .la-zodiac-leo__head { transform-box: view-box; transform-origin: 10px 16px; }
.la-zodiac-leo:hover .la-zodiac-leo__mane, .la-zodiac-leo.la-on .la-zodiac-leo__mane { animation: la-zodiac-leo-mane 1100ms linear both; }
.la-zodiac-leo:hover .la-zodiac-leo__head, .la-zodiac-leo.la-on .la-zodiac-leo__head { animation: la-zodiac-leo-head 1100ms linear both; }
@keyframes la-zodiac-leo-mane {
  0% { transform: none; animation-timing-function: ease-in-out; }
  23.64% { transform: skewX(17deg); animation-timing-function: ease-in-out; }
  30% { transform: skewX(17deg); animation-timing-function: cubic-bezier(.6,0,.3,1); }
  50.91% { transform: skewX(-19deg); animation-timing-function: linear; }
  60% { transform: skewX(-19deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@keyframes la-zodiac-leo-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  23.64%, 30% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.6,0,.3,1); }
  50.91%, 61.82% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  94.55%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-leo .la-zodiac-leo__mane, .la-zodiac-leo .la-zodiac-leo__head { animation: none !important; } }
`

export function ZodiacLeoIcon({ size = 24, animate, className, ...props }: ZodiacLeoIconProps) {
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
      className={`la-zodiac-leo${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-leo__mane" d="M10 16c0-4-3-4.5-3-8a5 5 0 0 1 10 0c0 3.466-3 6.196-3 10a3 3 0 0 0 6 0" />
      <circle className="la-zodiac-leo__head" cx="7" cy="16" r="3" />
    </svg>
  )
}

export default ZodiacLeoIcon
