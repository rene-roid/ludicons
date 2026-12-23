import type { SVGProps } from 'react'

export interface ZodiacGeminiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One becomes two: the twins step together until they stand as a single line, then split apart, a step too wide,
// and settle side by side, always mirroring each other.
const css = `
.la-zodiac-gemini .la-zodiac-gemini__twin-l { transform-box: view-box; transform-origin: 8px 12px; }
.la-zodiac-gemini .la-zodiac-gemini__twin-r { transform-box: view-box; transform-origin: 16px 12px; }
.la-zodiac-gemini:hover .la-zodiac-gemini__twin-l, .la-zodiac-gemini.la-on .la-zodiac-gemini__twin-l { animation: la-zodiac-gemini-twin-l 1050ms linear both; }
.la-zodiac-gemini:hover .la-zodiac-gemini__twin-r, .la-zodiac-gemini.la-on .la-zodiac-gemini__twin-r { animation: la-zodiac-gemini-twin-r 1050ms linear both; }
@keyframes la-zodiac-gemini-twin-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12.38% { transform: translateX(-1.6px) scaleY(1.02); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  28.57% { transform: translateX(4px) scaleY(.97); animation-timing-function: linear; }
  41.9% { transform: translateX(4px) scaleY(.97); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  57.14% { transform: translateX(-2.2px) scaleY(1.03); animation-timing-function: linear; }
  66.67% { transform: translateX(-2.2px) scaleY(1.03); animation-timing-function: ease-in-out; }
  91.43%, 100% { transform: none; }
}
@keyframes la-zodiac-gemini-twin-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12.38% { transform: translateX(1.6px) scaleY(1.02); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  28.57% { transform: translateX(-4px) scaleY(.97); animation-timing-function: linear; }
  41.9% { transform: translateX(-4px) scaleY(.97); animation-timing-function: cubic-bezier(.3,0,.2,1); }
  57.14% { transform: translateX(2.2px) scaleY(1.03); animation-timing-function: linear; }
  66.67% { transform: translateX(2.2px) scaleY(1.03); animation-timing-function: ease-in-out; }
  91.43%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-gemini .la-zodiac-gemini__twin-l, .la-zodiac-gemini .la-zodiac-gemini__twin-r { animation: none !important; } }
`

export function ZodiacGeminiIcon({ size = 24, animate, className, ...props }: ZodiacGeminiIconProps) {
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
      className={`la-zodiac-gemini${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-zodiac-gemini__twin-r" d="M16 4.525v14.948" />
      <path d="M20 3A17 17 0 0 1 4 3" />
      <path d="M4 21a17 17 0 0 1 16 0" />
      <path className="la-zodiac-gemini__twin-l" d="M8 4.525v14.948" />
    </svg>
  )
}

export default ZodiacGeminiIcon
