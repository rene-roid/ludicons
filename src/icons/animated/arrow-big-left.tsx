import { type SVGProps } from 'react'

export interface ArrowBigLeftIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Compress along the shaft, push toward the tip and ease back to centre.
const css = `
.la-arrow-big-left__arrow { transform-box: fill-box; transform-origin: center; }
.la-arrow-big-left:hover .la-arrow-big-left__arrow, .la-arrow-big-left.la-on .la-arrow-big-left__arrow { animation: la-arrow-big-left-push .72s both; }
@keyframes la-arrow-big-left-push {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28% { transform: translateX(2px) scaleX(.84); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  52% { transform: translateX(-2px) scaleX(1.02); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-arrow-big-left .la-arrow-big-left__arrow { animation: none !important; } }
`

export function ArrowBigLeftIcon({ size = 24, animate, className, ...props }: ArrowBigLeftIconProps) {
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
      className={`la-arrow-big-left${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-arrow-big-left__arrow" d="M10.793 19.793a.707.707 0 0 0 1.207-.5V16a1 1 0 0 1 1-1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-6a1 1 0 0 1-1-1V4.707a.707.707 0 0 0-1.207-.5l-6.94 6.94a1.207 1.207 0 0 0 0 1.707z" />
    </svg>
  )
}

export default ArrowBigLeftIcon
