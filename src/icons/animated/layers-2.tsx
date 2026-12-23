import type { SVGProps } from 'react'

export interface Layers2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One sheet laid on the other: the top sheet lifts, drops 8u flat onto the lower one so the two are a single sheet,
// the pile dips under the landing, and then the sheet is picked up again by one end and laid level.
const css = `
.la-layers-2 .la-layers-2__top { transform-box: fill-box; transform-origin: center; }
.la-layers-2:hover .la-layers-2__top, .la-layers-2.la-on .la-layers-2__top { animation: la-layers-2-top 1.05s both; }
.la-layers-2:hover .la-layers-2__bottom, .la-layers-2.la-on .la-layers-2__bottom { animation: la-layers-2-bottom 1.05s both; }
@keyframes la-layers-2-top {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: translate(0, -.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34% { transform: translate(0, 2.4px); animation-timing-function: steps(1, end); }
  34.1% { transform: translate(0, 8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 54% { transform: translate(0, 8.8px); animation-timing-function: steps(1, end); }
  54.1% { transform: translate(0, 2.4px) rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translate(0, .6px) rotate(-7deg); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-layers-2-bottom {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 54% { transform: translate(0, .8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layers-2 .la-layers-2__top, .la-layers-2 .la-layers-2__bottom { animation: none !important; } }
`

export function Layers2Icon({ size = 24, animate, className, ...props }: Layers2IconProps) {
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
      className={`la-layers-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-layers-2__top" d="M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74z" />
      <path className="la-layers-2__bottom" d="m20 14.285 1.5.845a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74l1.5-.845" />
    </svg>
  )
}

export default Layers2Icon
