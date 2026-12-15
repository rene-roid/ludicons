import type { SVGProps } from 'react'

export interface CircleArrowDownLeftExitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Way out: the arrow is drawn slowly all the way back into the ring, 6u along its own line, until its head is inside the
// circle; it holds a beat, then shoots out through the gap in the ring to the bottom-left corner and stops dead there.
// It is the closed circle-arrows' rule with an open ring: the arrow travels the way it points, and here the ring lets it
// out. The corner sits on the frame edge, so the arrow never goes past its rest place and nothing squashes against it.
const css = `
.la-circle-arrow-down-left-exit:hover .la-circle-arrow-down-left-exit__arrow, .la-circle-arrow-down-left-exit.la-on .la-circle-arrow-down-left-exit__arrow { animation: la-circle-arrow-down-left-exit-exit .9s both; }
@keyframes la-circle-arrow-down-left-exit-exit {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  36%, 46% { transform: translate(4.25px, -4.25px); animation-timing-function: cubic-bezier(.55, 0, .15, 1); }
  62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-arrow-down-left-exit .la-circle-arrow-down-left-exit__arrow { animation: none !important; } }
`

export function CircleArrowDownLeftExitIcon({ size = 24, animate, className, ...props }: CircleArrowDownLeftExitIconProps) {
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
      className={`la-circle-arrow-down-left-exit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 12a10 10 0 1 1 10 10" />
      <g className="la-circle-arrow-down-left-exit__arrow">
        <path d="m2 22 10-10" />
        <path d="M8 22H2v-6" />
      </g>
    </svg>
  )
}

export default CircleArrowDownLeftExitIcon
