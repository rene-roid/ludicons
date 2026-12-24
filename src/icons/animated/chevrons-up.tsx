import { type SVGProps } from 'react'

export interface ChevronsUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: both chevrons draw back, the front one shoots up, the back one catches it up, and together they glide
// home.
const css = `
.la-chevrons-up:hover .la-chevrons-up__front, .la-chevrons-up.la-on .la-chevrons-up__front { animation: la-chevrons-up-front 0.9s both; }
.la-chevrons-up:hover .la-chevrons-up__back, .la-chevrons-up.la-on .la-chevrons-up__back { animation: la-chevrons-up-back 0.9s both; }
@keyframes la-chevrons-up-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38.89%, 62.22% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@keyframes la-chevrons-up-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67%, 32.22% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54.44%, 62.22% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-up .la-chevrons-up__front, .la-chevrons-up .la-chevrons-up__back { animation: none !important; } }
`

export function ChevronsUpIcon({ size = 24, animate, className, ...props }: ChevronsUpIconProps) {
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
      className={`la-chevrons-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-up__front" d="m17 11-5-5-5 5" />
      <path className="la-chevrons-up__back" d="m17 18-5-5-5 5" />
    </svg>
  )
}

export default ChevronsUpIcon
