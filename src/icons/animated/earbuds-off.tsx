import type { SVGProps } from 'react'

export interface EarbudsOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The music is cut: the slash pulls out and the pair heals, both stems kick over on the beat, and as they swing back
// the slash strikes through and stops them dead.
const css = `
.la-earbuds-off .la-earbuds-off__left { transform-box: view-box; transform-origin: 7px 7px; }
.la-earbuds-off .la-earbuds-off__right { transform-box: view-box; transform-origin: 17px 7px; }
.la-earbuds-off .la-earbuds-off__fx-whole { opacity: 0; }
.la-earbuds-off:hover .la-earbuds-off__all, .la-earbuds-off.la-on .la-earbuds-off__all { animation: la-earbuds-off-jolt 1.1s both; }
.la-earbuds-off:hover .la-earbuds-off__slash, .la-earbuds-off.la-on .la-earbuds-off__slash { animation: la-earbuds-off-slash 1.1s both; }
.la-earbuds-off:hover .la-earbuds-off__cut, .la-earbuds-off.la-on .la-earbuds-off__cut { animation: la-earbuds-off-cut 1.1s steps(1, end) both; }
.la-earbuds-off:hover .la-earbuds-off__fx-whole, .la-earbuds-off.la-on .la-earbuds-off__fx-whole { animation: la-earbuds-off-whole 1.1s steps(1, end) both; }
.la-earbuds-off:hover .la-earbuds-off__left, .la-earbuds-off.la-on .la-earbuds-off__left { animation: la-earbuds-off-kick 1.1s both; }
.la-earbuds-off:hover .la-earbuds-off__right, .la-earbuds-off.la-on .la-earbuds-off__right { animation: la-earbuds-off-kick 1.1s both; }
@keyframes la-earbuds-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14%, 47% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  47.1% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  54%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-earbuds-off-cut {
  0% { opacity: 1; }
  10%, 51.9% { opacity: 0; }
  52%, 100% { opacity: 1; }
}
@keyframes la-earbuds-off-whole {
  0% { opacity: 0; }
  10%, 51.9% { opacity: 1; }
  52%, 100% { opacity: 0; }
}
@keyframes la-earbuds-off-jolt {
  0%, 52% { transform: none; animation-timing-function: steps(1, end); }
  54%, 63% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  84%, 100% { transform: none; }
}

@keyframes la-earbuds-off-kick {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  30%, 39% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  52%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds-off .la-earbuds-off__all, .la-earbuds-off .la-earbuds-off__slash, .la-earbuds-off .la-earbuds-off__cut, .la-earbuds-off .la-earbuds-off__fx-whole, .la-earbuds-off .la-earbuds-off__left, .la-earbuds-off .la-earbuds-off__right { animation: none !important; } }
`

export function EarbudsOffIcon({ size = 24, animate, className, ...props }: EarbudsOffIconProps) {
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
      className={`la-earbuds-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-earbuds-off__all">
        <g className="la-earbuds-off__cut">
          <path d="M10 10v9a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661 5 5 0 0 1 1.359-1.084" />
          <path d="M14 14v5a2 2 90 0 0 4 0v-1" />
          <path d="M18 12.343V11a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3a4 4 90 0 0-4 4v1.343" />
        </g>
        {/* the uncut pair, shown only while the slash is away */}
        <g className="la-earbuds-off__right">
          <path className="la-earbuds-off__fx-whole" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
        </g>
        <g className="la-earbuds-off__left">
          <path className="la-earbuds-off__fx-whole" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
        </g>
        <path className="la-earbuds-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default EarbudsOffIcon
