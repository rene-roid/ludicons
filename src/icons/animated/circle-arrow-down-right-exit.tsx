import type { SVGProps } from 'react'

export interface CircleArrowDownRightExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Way out: the arrow is drawn slowly all the way back into the ring, 6u along its own line, until its head is inside the
// circle; it holds a beat, then shoots out through the gap in the ring to the bottom-right corner and stops dead there.
// It is the closed circle-arrows' rule with an open ring: the arrow travels the way it points, and here the ring lets it
// out. The corner sits on the frame edge, so the arrow never goes past its rest place and nothing squashes against it.
const css = `
.la-circle-arrow-down-right-exit:hover .la-circle-arrow-down-right-exit__arrow, .la-circle-arrow-down-right-exit.la-on .la-circle-arrow-down-right-exit__arrow { animation: la-circle-arrow-down-right-exit-exit .9s both; }
@keyframes la-circle-arrow-down-right-exit-exit {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  36%, 46% { transform: translate(-4.25px, -4.25px); animation-timing-function: cubic-bezier(.55, 0, .15, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-down-right-exit .la-circle-arrow-down-right-exit__arrow { animation: none !important; } }
`

export function CircleArrowDownRightExitIcon({ size = 24, animate, className, ...props }: CircleArrowDownRightExitIconProps) {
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
      className={`la-circle-arrow-down-right-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 22a10 10 0 1 1 10-10" />
      <g className="la-circle-arrow-down-right-exit__arrow">
        <path d="M22 22 12 12" />
        <path d="M22 16v6h-6" />
      </g>
    </svg>
  )
}

export default CircleArrowDownRightExitIcon
