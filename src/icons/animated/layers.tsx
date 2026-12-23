import type { SVGProps } from 'react'

export interface LayersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pressed flat and fanned out: the stack stretches, the top and bottom sheets are slammed onto the middle one so
// the pile is a single sheet (5u apart, their edges lie exactly on each other), and after a beat it springs open
// into three again. The last stretch is a snap, as edges 1-4u apart would blot together.
const css = `
.la-layers:hover .la-layers__top, .la-layers.la-on .la-layers__top { animation: la-layers-top 1s both; }
.la-layers:hover .la-layers__bottom, .la-layers.la-on .la-layers__bottom { animation: la-layers-bottom 1s both; }
@keyframes la-layers-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: translate(0, -.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translate(0, 1.4px); animation-timing-function: steps(1, end); }
  33.1%, 52% { transform: translate(0, 5px); animation-timing-function: steps(1, end); }
  52.1% { transform: translate(0, 1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 68% { transform: translate(0, -.8px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-layers-bottom {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translate(0, -1.4px); animation-timing-function: steps(1, end); }
  33.1%, 52% { transform: translate(0, -5px); animation-timing-function: steps(1, end); }
  52.1% { transform: translate(0, -1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 68% { transform: translate(0, .8px); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers .la-layers__top, .la-layers .la-layers__bottom { animation: none !important; } }
`

export function LayersIcon({ size = 24, animate, className, ...props }: LayersIconProps) {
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
      className={`la-layers${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-layers__top" d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
      <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
      <path className="la-layers__bottom" d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
    </svg>
  )
}

export default LayersIcon
