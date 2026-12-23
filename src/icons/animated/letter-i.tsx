import type { SVGProps } from 'react'

export interface LetterIIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It topples over flat onto the baseline, lies there a moment, and is stood up again.
const css = `
.la-letter-i .la-letter-i__fall { transform-box: view-box; transform-origin: 12px 12px; }
.la-letter-i:hover .la-letter-i__fall, .la-letter-i.la-on .la-letter-i__fall { animation: la-letter-i-fall 1.1s both; }
@keyframes la-letter-i-fall {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: rotate(-5deg); animation-timing-function: linear; }
  13.714% { transform: translateY(.011px) rotate(-3.061deg); animation-timing-function: linear; }
  17.429% { transform: translateY(.009px) rotate(2.755deg); animation-timing-function: linear; }
  21.143% { transform: translateY(.188px) rotate(12.449deg); animation-timing-function: linear; }
  24.857% { transform: translateY(.811px) rotate(26.02deg); animation-timing-function: linear; }
  28.571% { transform: translateY(2.194px) rotate(43.469deg); animation-timing-function: linear; }
  32.286% { transform: translateY(4.593px) rotate(64.796deg); animation-timing-function: linear; }
  36% { transform: translateY(8px) rotate(90deg); animation-timing-function: linear; }
  50% { transform: translateY(8px) rotate(90deg); animation-timing-function: linear; }
  53.667% { transform: translateY(7.971px) rotate(89.792deg); animation-timing-function: linear; }
  57.333% { transform: translateY(7.767px) rotate(88.333deg); animation-timing-function: linear; }
  61% { transform: translateY(7.216px) rotate(84.375deg); animation-timing-function: linear; }
  64.667% { transform: translateY(6.155px) rotate(76.667deg); animation-timing-function: linear; }
  68.333% { transform: translateY(4.488px) rotate(63.958deg); animation-timing-function: linear; }
  72% { transform: translateY(2.343px) rotate(45deg); animation-timing-function: linear; }
  75.667% { transform: translateY(.812px) rotate(26.042deg); animation-timing-function: linear; }
  79.333% { transform: translateY(.216px) rotate(13.333deg); animation-timing-function: linear; }
  83% { transform: translateY(.039px) rotate(5.625deg); animation-timing-function: linear; }
  86.667% { transform: translateY(.003px) rotate(1.667deg); animation-timing-function: linear; }
  90.333% { transform: translateY(0px) rotate(.208deg); animation-timing-function: linear; }
  94% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-i .la-letter-i__fall { animation: none !important; } }
`

export function LetterIIcon({ size = 24, animate, className, ...props }: LetterIIconProps) {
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
      className={`la-letter-i${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-i__fall" d="M12 20V4" />
    </svg>
  )
}

export default LetterIIcon
