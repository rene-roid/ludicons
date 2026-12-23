import type { SVGProps } from 'react'

export interface LetterJIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It rocks on the round of its hook like a rocking chair: back, forth, and upright.
const css = `
.la-letter-j .la-letter-j__rock { transform-box: view-box; transform-origin: 12px 15px; }
.la-letter-j:hover .la-letter-j__rock, .la-letter-j.la-on .la-letter-j__rock { animation: la-letter-j-rock 1.1s both; }
@keyframes la-letter-j-rock {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  30% { transform: translateX(-3.316px) rotate(-38deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  62% { transform: translateX(1.745px) rotate(20deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j .la-letter-j__rock { animation: none !important; } }
`

export function LetterJIcon({ size = 24, animate, className, ...props }: LetterJIconProps) {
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
      className={`la-letter-j${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-j__rock" d="M17 4v11a5 5 0 0 1-10 0" />
    </svg>
  )
}

export default LetterJIcon
