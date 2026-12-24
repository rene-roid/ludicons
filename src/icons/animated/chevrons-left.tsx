import { type SVGProps } from 'react'

export interface ChevronsLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Skip ahead: both chevrons draw back, the front one shoots to the left, the back one catches it up, and together
// they glide home.
const css = `
.la-chevrons-left:hover .la-chevrons-left__front, .la-chevrons-left.la-on .la-chevrons-left__front { animation: la-chevrons-left-front 0.9s both; }
.la-chevrons-left:hover .la-chevrons-left__back, .la-chevrons-left.la-on .la-chevrons-left__back { animation: la-chevrons-left-back 0.9s both; }
@keyframes la-chevrons-left-front {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  38.89%, 62.22% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@keyframes la-chevrons-left-back {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67%, 32.22% { transform: translate(1.6px, 0px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  54.44%, 62.22% { transform: translate(-4px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-chevrons-left .la-chevrons-left__front, .la-chevrons-left .la-chevrons-left__back { animation: none !important; } }
`

export function ChevronsLeftIcon({ size = 24, animate, className, ...props }: ChevronsLeftIconProps) {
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
      className={`la-chevrons-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-chevrons-left__front" d="m11 17-5-5 5-5" />
      <path className="la-chevrons-left__back" d="m18 17-5-5 5-5" />
    </svg>
  )
}

export default ChevronsLeftIcon
