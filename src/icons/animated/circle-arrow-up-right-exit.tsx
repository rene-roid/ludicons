import type { SVGProps } from 'react'

export interface CircleArrowUpRightExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Way out: the arrow is drawn slowly all the way back into the ring, 6u along its own line, until its head is inside the
// circle; it holds a beat, then shoots out through the gap in the ring to the top-right corner and stops dead there.
// It is the closed circle-arrows' rule with an open ring: the arrow travels the way it points, and here the ring lets it
// out. The corner sits on the frame edge, so the arrow never goes past its rest place and nothing squashes against it.
const css = `
.la-circle-arrow-up-right-exit:hover .la-circle-arrow-up-right-exit__arrow, .la-circle-arrow-up-right-exit.la-on .la-circle-arrow-up-right-exit__arrow { animation: la-circle-arrow-up-right-exit-exit .9s both; }
@keyframes la-circle-arrow-up-right-exit-exit {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  36%, 46% { transform: translate(-4.25px, 4.25px); animation-timing-function: cubic-bezier(.55, 0, .15, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-up-right-exit .la-circle-arrow-up-right-exit__arrow { animation: none !important; } }
`

export function CircleArrowUpRightExitIcon({ size = 24, animate, className, ...props }: CircleArrowUpRightExitIconProps) {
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
      className={`la-circle-arrow-up-right-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 12A10 10 0 1 1 12 2" />
      <g className="la-circle-arrow-up-right-exit__arrow">
        <path d="M22 2 12 12" />
        <path d="M16 2h6v6" />
      </g>
    </svg>
  )
}

export default CircleArrowUpRightExitIcon
