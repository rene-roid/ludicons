import { type SVGProps } from 'react'

export interface ArrowBigUpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compress along the shaft, push toward the tip and ease back to centre.
const css = `
.la-arrow-big-up__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-up:hover .la-arrow-big-up__arrow, .la-arrow-big-up.la-on .la-arrow-big-up__arrow { animation: la-arrow-big-up-push .72s both; }
@keyframes la-arrow-big-up-push {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28% { transform: translateY(2px) scaleY(.84); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52% { transform: translateY(-2px) scaleY(1.02); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-up .la-arrow-big-up__arrow { animation: none !important; } }
`

export function ArrowBigUpIcon({ size = 24, animate, className, ...props }: ArrowBigUpIconProps) {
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
      className={`la-arrow-big-up${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-up__arrow" d="M9 19a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-6a1 1 0 0 1 1-1h3.293a.707.707 0 0 0 .5-1.207l-7.086-7.086a1 1 0 0 0-1.414 0l-7.086 7.086a.707.707 0 0 0 .5 1.207H8a1 1 0 0 1 1 1z" />
    </svg>
  )
}

export default ArrowBigUpIcon
