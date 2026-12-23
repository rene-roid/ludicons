import type { SVGProps } from 'react'

export interface LetterAIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The crossbar is hoisted up between the legs, then dropped to the feet, where it closes the A into a delta (a triangle) for a
// beat, and slides back up to its notch. It narrows and widens with the legs, so it always spans them.
const css = `
.la-letter-a .la-letter-a__bar { transform-box: fill-box; transform-origin: center; }
.la-letter-a:hover .la-letter-a__bar, .la-letter-a.la-on .la-letter-a__bar { animation: la-letter-a-bar 1.05s both; }
@keyframes la-letter-a-bar {
  0% { transform: none; animation-timing-function: ease-in-out; }
  26%, 32% { transform: translateY(-3.2px) scaleX(.69); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  50%, 64% { transform: translateY(6px) scaleX(1.47); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-a .la-letter-a__bar { animation: none !important; } }
`

export function LetterAIcon({ size = 24, animate, className, ...props }: LetterAIconProps) {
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
      className={`la-letter-a${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-a__bar" d="M17.117 14H6.883" />
      <path d="m4 20 7.55-15.712a.5.5 0 0 1 .9 0L20 20" />
    </svg>
  )
}

export default LetterAIcon
