import type { SVGProps } from 'react'

export interface LetterVIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It teeters on its point: it leans one way, tips over to the other, and finds its balance.
const css = `
.la-letter-v .la-letter-v__lean { transform-box: view-box; transform-origin: 12px 20px; }
.la-letter-v:hover .la-letter-v__lean, .la-letter-v.la-on .la-letter-v__lean { animation: la-letter-v-lean 1.1s both; }
@keyframes la-letter-v-lean {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  28% { transform: rotate(-19deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  62% { transform: rotate(19deg); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-letter-v .la-letter-v__lean { animation: none !important; } }
`

export function LetterVIcon({ size = 24, animate, className, ...props }: LetterVIconProps) {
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
      className={`la-letter-v${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-v__lean" d="m6 4 5.765 15.835a.25.25 0 0 0 .47 0L18 4" />
    </svg>
  )
}

export default LetterVIcon
