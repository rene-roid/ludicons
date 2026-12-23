import type { SVGProps } from 'react'

export interface GripHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dragging a sheet by its handle: grabbed by the middle, the dots are hauled up in a bunch with the outer ones
// trailing behind, then pulled all the way down, and let go to spread out again.
const css = `
.la-grip-horizontal:hover .la-grip-horizontal__top-middle, .la-grip-horizontal.la-on .la-grip-horizontal__top-middle { animation: la-grip-horizontal-top-middle 1.2s both; }
.la-grip-horizontal:hover .la-grip-horizontal__top-sides, .la-grip-horizontal.la-on .la-grip-horizontal__top-sides { animation: la-grip-horizontal-top-sides 1.2s both; }
.la-grip-horizontal:hover .la-grip-horizontal__bottom-middle, .la-grip-horizontal.la-on .la-grip-horizontal__bottom-middle { animation: la-grip-horizontal-bottom-middle 1.2s both; }
.la-grip-horizontal:hover .la-grip-horizontal__bottom-sides, .la-grip-horizontal.la-on .la-grip-horizontal__bottom-sides { animation: la-grip-horizontal-bottom-sides 1.2s both; }
@keyframes la-grip-horizontal-top-middle {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  26%, 49% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  71%, 79% { transform: translateY(7.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-top-sides {
  0%, 7% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  29%, 52% { transform: translateY(-6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  74%, 79% { transform: translateY(7.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-bottom-middle {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  30%, 45% { transform: translateY(-7.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  67%, 79% { transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@keyframes la-grip-horizontal-bottom-sides {
  0%, 11% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  33%, 48% { transform: translateY(-7.6px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  70%, 79% { transform: translateY(6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-grip-horizontal .la-grip-horizontal__top-middle, .la-grip-horizontal .la-grip-horizontal__top-sides, .la-grip-horizontal .la-grip-horizontal__bottom-middle, .la-grip-horizontal .la-grip-horizontal__bottom-sides { animation: none !important; } }
`

export function GripHorizontalIcon({ size = 24, animate, className, ...props }: GripHorizontalIconProps) {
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
      className={`la-grip-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-grip-horizontal__top-middle">
        <circle cx="12" cy="9" r="1" />
      </g>
      <g className="la-grip-horizontal__top-sides">
        <circle cx="5" cy="9" r="1" />
        <circle cx="19" cy="9" r="1" />
      </g>
      <g className="la-grip-horizontal__bottom-middle">
        <circle cx="12" cy="15" r="1" />
      </g>
      <g className="la-grip-horizontal__bottom-sides">
        <circle cx="5" cy="15" r="1" />
        <circle cx="19" cy="15" r="1" />
      </g>
    </svg>
  )
}

export default GripHorizontalIcon
