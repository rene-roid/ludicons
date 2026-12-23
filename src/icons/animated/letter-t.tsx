import type { SVGProps } from 'react'

export interface LetterTIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A pendulum: the stem swings to and fro from the middle of the bar and hangs still.
const css = `
.la-letter-t .la-letter-t__stem { transform-box: view-box; transform-origin: 12px 4px; }
.la-letter-t:hover .la-letter-t__stem, .la-letter-t.la-on .la-letter-t__stem { animation: la-letter-t-stem 1.15s both; }
@keyframes la-letter-t-stem {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  22% { transform: rotate(30deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  52% { transform: rotate(-26deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  76% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-t .la-letter-t__stem { animation: none !important; } }
`

export function LetterTIcon({ size = 24, animate, className, ...props }: LetterTIconProps) {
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
      className={`la-letter-t${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-t__stem" d="M12 20V4" />
      <path d="M5 4h14" />
    </svg>
  )
}

export default LetterTIcon
