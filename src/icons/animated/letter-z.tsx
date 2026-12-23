import type { SVGProps } from 'react'

export interface LetterZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It tips over onto its side, where it reads as an N for a moment, and is stood back up.
const css = `
.la-letter-z .la-letter-z__tip { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-z:hover .la-letter-z__tip, .la-letter-z.la-on .la-letter-z__tip { animation: la-letter-z-tip 1.1s both; }
@keyframes la-letter-z-tip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 58% { transform: translateY(2px) rotate(-90deg); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-z .la-letter-z__tip { animation: none !important; } }
`

export function LetterZIcon({ size = 24, animate, className, ...props }: LetterZIconProps) {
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
      className={`la-letter-z${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-z__tip" d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18" />
    </svg>
  )
}

export default LetterZIcon
