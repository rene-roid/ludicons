import type { SVGProps } from 'react'

export interface BoxesLinkedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the top box pulls its link back into itself and shoots it out again at the bottom box, which is knocked
// a little to the side as it arrives; the bottom box answers the same way along its own link and the top box is
// knocked. The links are redrawn with dashes from the box they belong to (the top box's path starts with its own
// inner edge, which stays drawn).
const css = `
.la-boxes-linked:hover .la-boxes-linked__arm-a, .la-boxes-linked.la-on .la-boxes-linked__arm-a { animation: la-boxes-linked-send-a 1.15s both; }
.la-boxes-linked:hover .la-boxes-linked__arm-b, .la-boxes-linked.la-on .la-boxes-linked__arm-b { animation: la-boxes-linked-send-b 1.15s both; }
.la-boxes-linked:hover .la-boxes-linked__box-a, .la-boxes-linked.la-on .la-boxes-linked__box-a { animation: la-boxes-linked-hit-a 1.15s both; }
.la-boxes-linked:hover .la-boxes-linked__box-b, .la-boxes-linked.la-on .la-boxes-linked__box-b { animation: la-boxes-linked-hit-b 1.15s both; }
@keyframes la-boxes-linked-send-a {
  0% { stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  14.78%, 19.13% { stroke-dasharray: 0.229 2.1; animation-timing-function: cubic-bezier(.15, .7, .3, 1); }
  31.3%, 100% { stroke-dasharray: 1.05 2.1; }
}
@keyframes la-boxes-linked-send-b {
  0%, 45.22% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  60%, 64.35% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: cubic-bezier(.15, .7, .3, 1); }
  76.52%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-boxes-linked-hit-b {
  0%, 28.7% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.04% { transform: translateX(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  50.43%, 100% { transform: none; }
}
@keyframes la-boxes-linked-hit-a {
  0%, 73.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.26% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  95.65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes-linked .la-boxes-linked__arm-a, .la-boxes-linked .la-boxes-linked__arm-b, .la-boxes-linked .la-boxes-linked__box-a, .la-boxes-linked .la-boxes-linked__box-b { animation: none !important; } }
`

export function BoxesLinkedIcon({ size = 24, animate, className, ...props }: BoxesLinkedIconProps) {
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
      className={`la-boxes-linked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-boxes-linked__box-b">
        <path className="la-boxes-linked__arm-b" pathLength={1} d="M14 6h2a2 2 0 0 1 2 2v5" />
        <path d="M14.21 15.202 18 17.4V22" />
        <path d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.051z" />
        <path d="m18 17.4 3.79-2.198" />
      </g>
      <g className="la-boxes-linked__box-a">
        <path className="la-boxes-linked__arm-a" pathLength={1} d="M2.21 4.202 6 6.4V16a2 2 0 0 0 2 2h2" />
        <path d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.052z" />
        <path d="m6 6.4 3.79-2.198" />
      </g>
    </svg>
  )
}

export default BoxesLinkedIcon
