import type { SVGProps } from 'react'

export interface LetterJIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It turns into its own lowercase: the stem ducks out from under its top end, which is left hanging in the air as the
// dot of a j; then the stem springs back up and swallows it.
const css = `
.la-letter-j .la-letter-j__fx-dot { opacity: 0; }
.la-letter-j:hover .la-letter-j__stroke, .la-letter-j.la-on .la-letter-j__stroke { animation: la-letter-j-duck 1s both; }
.la-letter-j:hover .la-letter-j__fx-dot, .la-letter-j.la-on .la-letter-j__fx-dot { animation: la-letter-j-dot 1s both; }
@keyframes la-letter-j-duck {
  0%, 5% { stroke-dasharray: 28 28; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { stroke-dasharray: 28 28; stroke-dashoffset: -7; animation-timing-function: ease-in-out; }
  34%, 56% { stroke-dasharray: 28 28; stroke-dashoffset: -5.8; animation-timing-function: ease-in-out; }
  66% { stroke-dasharray: 28 28; stroke-dashoffset: -7.2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80%, 100% { stroke-dasharray: 28 28; stroke-dashoffset: 0; }
}
@keyframes la-letter-j-dot {
  0%, 5% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  5.1% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22% { opacity: 1; transform: translateY(-1.4px); animation-timing-function: ease-in-out; }
  34%, 72% { opacity: 1; transform: none; }
  80% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  81%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-j .la-letter-j__stroke, .la-letter-j .la-letter-j__fx-dot { animation: none !important; } }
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
      <path className="la-letter-j__stroke" d="M17 4v11a5 5 0 0 1-10 0" />
      <path className="la-letter-j__fx-dot" d="M17 4h.01" />
    </svg>
  )
}

export default LetterJIcon
