import type { SVGProps } from 'react'

export interface LetterNIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It tips over onto its side, where it reads as a Z for a moment, and is stood back up.
const css = `
.la-letter-n .la-letter-n__tip { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-n:hover .la-letter-n__tip, .la-letter-n.la-on .la-letter-n__tip { animation: la-letter-n-tip 1.1s both; }
@keyframes la-letter-n-tip {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  38%, 58% { transform: translateY(2px) rotate(90deg); animation-timing-function: cubic-bezier(.5,0,.2,1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-n .la-letter-n__tip { animation: none !important; } }
`

export function LetterNIcon({ size = 24, animate, className, ...props }: LetterNIconProps) {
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
      className={`la-letter-n${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-n__tip" d="M6 20V4.25a.25.25 0 0 1 .455-.143l11.09 15.786a.25.25 0 0 0 .455-.144V4" />
    </svg>
  )
}

export default LetterNIcon
