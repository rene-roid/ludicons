import type { SVGProps } from 'react'

export interface LetterGIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A timer knob: it is wound back in three clicks and let go, so it runs round to where it was.
const css = `
.la-letter-g .la-letter-g__knob { transform-box: view-box; transform-origin: 13px 12px; }
.la-letter-g:hover .la-letter-g__knob, .la-letter-g.la-on .la-letter-g__knob { animation: la-letter-g-knob 1.15s both; }
@keyframes la-letter-g-knob {
  0% { transform: none; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  14%, 18% { transform: rotate(-40deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  32%, 36% { transform: rotate(-80deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  50%, 58% { transform: rotate(-120deg); animation-timing-function: cubic-bezier(.5,0,.3,1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-g .la-letter-g__knob { animation: none !important; } }
`

export function LetterGIcon({ size = 24, animate, className, ...props }: LetterGIconProps) {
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
      className={`la-letter-g${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-g__knob" d="M19 6.708a8 8 0 1 0-.526 11.126c.355-.333.526-.811.526-1.299V13a1 1 0 0 0-1-1h-4" />
    </svg>
  )
}

export default LetterGIcon
