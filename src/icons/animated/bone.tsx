import type { SVGProps } from 'react'

export interface BoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tossed: the bone dips back, flips once end over end in the air and glides back into its place.
const css = `
.la-bone .la-bone__toss, .la-bone .la-bone__bone { transform-box: view-box; transform-origin: 12px 12px; }
.la-bone:hover .la-bone__toss, .la-bone.la-on .la-bone__toss { animation: la-bone-toss 0.9s both; }
.la-bone:hover .la-bone__bone, .la-bone.la-on .la-bone__bone { animation: la-bone-bone 0.9s both; }
@keyframes la-bone-toss {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: scale(.94); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  46% { transform: translateY(-1.5px) scale(.78); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-bone-bone {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.4, .1, .3, 1); }
  92% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  92.5%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bone .la-bone__toss, .la-bone .la-bone__bone { animation: none !important; } }
`

export function BoneIcon({ size = 24, animate, className, ...props }: BoneIconProps) {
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
      className={`la-bone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bone__toss">
        <path className="la-bone__bone" d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
      </g>
    </svg>
  )
}

export default BoneIcon
