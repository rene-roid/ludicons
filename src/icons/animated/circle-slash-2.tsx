import type { SVGProps } from 'react'

export interface CircleSlash2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Struck out: the slash pulls back up into its top right corner and leaves the ring clear for a beat, then it strikes back
// down through the ring to the far corner, faster and faster, and the blow knocks the ring a pixel along with it; the
// ring hangs there a moment and eases home. The strike starts from a short length, so no
// dot of its cap shows first.
const css = `
.la-circle-slash-2:hover .la-circle-slash-2__ring, .la-circle-slash-2.la-on .la-circle-slash-2__ring { animation: la-circle-slash-2-knock 1s both; }
.la-circle-slash-2:hover .la-circle-slash-2__slash, .la-circle-slash-2.la-on .la-circle-slash-2__slash { animation: la-circle-slash-2-strike 1s both; }
@keyframes la-circle-slash-2-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  24%, 40.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  41% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .85; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  54%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-circle-slash-2-knock {
  0%, 53% { transform: none; animation-timing-function: steps(1, start); }
  54%, 68% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-slash-2 .la-circle-slash-2__ring, .la-circle-slash-2 .la-circle-slash-2__slash { animation: none !important; } }
`

export function CircleSlash2Icon({ size = 24, animate, className, ...props }: CircleSlash2IconProps) {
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
      className={`la-circle-slash-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-circle-slash-2__ring" cx="12" cy="12" r="10" />
      <path className="la-circle-slash-2__slash" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default CircleSlash2Icon
