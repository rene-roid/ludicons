import type { SVGProps } from 'react'

export interface SquarePlusCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Added in: the plus backs off a little, dives through the open corner into the middle of the box, which is knocked back
// 1px as it stops, sits inside a beat, then slides back out to its corner.
const css = `
.la-square-plus-corner:hover .la-square-plus-corner__plus, .la-square-plus-corner.la-on .la-square-plus-corner__plus { animation: la-square-plus-corner-dive 1.05s both; }
.la-square-plus-corner:hover .la-square-plus-corner__box, .la-square-plus-corner.la-on .la-square-plus-corner__box { animation: la-square-plus-corner-knock 1.05s both; }
@keyframes la-square-plus-corner-dive {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32% { transform: translate(-7px, -7px); animation-timing-function: ease-out; }
  40%, 52% { transform: translate(-6px, -6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-square-plus-corner-knock {
  0%, 31% { transform: none; animation-timing-function: ease-out; }
  34% { transform: translate(-1px, -1px); animation-timing-function: ease-out; }
  46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-plus-corner .la-square-plus-corner__plus, .la-square-plus-corner .la-square-plus-corner__box { animation: none !important; } }
`

export function SquarePlusCornerIcon({ size = 24, animate, className, ...props }: SquarePlusCornerIconProps) {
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
      className={`la-square-plus-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-plus-corner__box" d="M12.354 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7.354" />
      <g className="la-square-plus-corner__plus">
        <path d="M15 18h6" />
        <path d="M18 15v6" />
      </g>
    </svg>
  )
}

export default SquarePlusCornerIcon
