import { type SVGProps } from 'react'

export interface OptionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The other option: the line reels half way back up from the way down while the way straight ahead closes instead; then
// that is opened again and the way down is laid once more.
const css = `
.la-option .la-option__fx-straight { opacity: 0; }
.la-option:hover .la-option__way, .la-option.la-on .la-option__way { animation: la-option-way 1s both; }
.la-option:hover .la-option__fx-straight, .la-option.la-on .la-option__fx-straight { animation: la-option-straight 1s both; }
@keyframes la-option-way {
  0% { stroke-dasharray: 1.05 3; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  34%, 48% { stroke-dasharray: .5 3; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  95%, 100% { stroke-dasharray: 1.05 3; }
}
@keyframes la-option-straight {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38%, 52% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; }
}
@media (prefers-reduced-motion: reduce) { .la-option .la-option__way, .la-option .la-option__fx-straight { animation: none !important; } }
`

export function OptionIcon({ size = 24, animate, className, ...props }: OptionIconProps) {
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
      className={`la-option${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 3h7" />
      <path className="la-option__way" pathLength={1} d="M3 3h5.28a1 1 0 0 1 .948.684l5.544 16.632a1 1 0 0 0 .949.684H21" />
      <path className="la-option__fx-straight" pathLength={1} d="M8.3 3H14" />
    </svg>
  )
}

export default OptionIcon
