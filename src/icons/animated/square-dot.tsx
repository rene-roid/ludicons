import type { SVGProps } from 'react'

export interface SquareDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A ball in a box: the dot shoots off, bounces off the right wall, the top and the left wall at true billiard angles,
// and that path brings it straight back to the middle, where it rolls to a stop. The box jolts a pixel at every hit.
const css = `
.la-square-dot:hover .la-square-dot__ball, .la-square-dot.la-on .la-square-dot__ball { animation: la-square-dot-bounce 1.05s both; }
.la-square-dot:hover .la-square-dot__box, .la-square-dot.la-on .la-square-dot__box { animation: la-square-dot-jolt 1.05s both; }
@keyframes la-square-dot-bounce {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .8); }
  22% { transform: translate(5.8px, -2.9px); animation-timing-function: linear; }
  37% { transform: translate(0, -5.8px); animation-timing-function: linear; }
  52% { transform: translate(-5.8px, -2.9px); animation-timing-function: cubic-bezier(.2, .5, .4, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-square-dot-jolt {
  0%, 21% { transform: none; animation-timing-function: steps(1, end); }
  22% { transform: translateX(1px); animation-timing-function: steps(1, end); }
  28% { transform: none; animation-timing-function: steps(1, end); }
  37% { transform: translateY(-1px); animation-timing-function: steps(1, end); }
  43% { transform: none; animation-timing-function: steps(1, end); }
  52% { transform: translateX(-1px); animation-timing-function: steps(1, end); }
  58%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-dot .la-square-dot__ball, .la-square-dot .la-square-dot__box { animation: none !important; } }
`

export function SquareDotIcon({ size = 24, animate, className, ...props }: SquareDotIconProps) {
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
      className={`la-square-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-square-dot__box" width="18" height="18" x="3" y="3" rx="2" />
      <circle className="la-square-dot__ball" cx="12" cy="12" r="1" />
    </svg>
  )
}

export default SquareDotIcon
