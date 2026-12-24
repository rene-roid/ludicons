import { type SVGProps, useId } from 'react'

export interface CandyOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The slash pulls back into its corner and the sweet heals behind it and rolls over in its wrapper as in candy, but
// when it has come round the slash comes down through it again.
const css = `
.la-candy-off .la-candy-off__end-1 { transform-box: view-box; transform-origin: 16.5px 7.5px; }
.la-candy-off .la-candy-off__end-2 { transform-box: view-box; transform-origin: 7.5px 16.5px; }
.la-candy-off .la-candy-off__fx-heal, .la-candy-off .la-candy-off__fx-whole { opacity: 0; }
.la-candy-off:hover .la-candy-off__slash, .la-candy-off.la-on .la-candy-off__slash { animation: la-candy-off-slash 1.05s both; }
.la-candy-off:hover .la-candy-off__fx-whole, .la-candy-off.la-on .la-candy-off__fx-whole { animation: la-candy-off-fx-whole 1.05s both; }
.la-candy-off:hover .la-candy-off__fx-heal, .la-candy-off.la-on .la-candy-off__fx-heal { animation: la-candy-off-fx-heal 1.05s both; }
.la-candy-off:hover .la-candy-off__lines, .la-candy-off.la-on .la-candy-off__lines { animation: la-candy-off-lines 1.05s both; }
.la-candy-off:hover .la-candy-off__fx-whole-stripes, .la-candy-off.la-on .la-candy-off__fx-whole-stripes { animation: la-candy-off-fx-whole-stripes 1.05s both; }
.la-candy-off:hover .la-candy-off__end-1, .la-candy-off.la-on .la-candy-off__end-1, .la-candy-off:hover .la-candy-off__end-2, .la-candy-off.la-on .la-candy-off__end-2 { animation: la-candy-off-end-1 1.05s both; }
@keyframes la-candy-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  62.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  79.05%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-candy-off-fx-whole {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  79.05%, 100% { opacity: 0; }
}
@keyframes la-candy-off-fx-heal {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  14.29%, 62.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  79.05%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-candy-off-lines {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; animation-timing-function: steps(1, end); }
  62.86%, 100% { opacity: 1; }
}
@keyframes la-candy-off-fx-whole-stripes {
  0%, 10.48% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.86%, 79.05% { transform: translateX(-8px); animation-timing-function: steps(1, end); }
  80%, 100% { transform: none; }
}
@keyframes la-candy-off-end-1 {
  0%, 7.62% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  36.19% { transform: rotate(-20deg) scale(.84); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  68.57%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-candy-off .la-candy-off__slash, .la-candy-off .la-candy-off__fx-whole, .la-candy-off .la-candy-off__fx-heal, .la-candy-off .la-candy-off__lines, .la-candy-off .la-candy-off__fx-whole-stripes, .la-candy-off .la-candy-off__end-1, .la-candy-off .la-candy-off__end-2 { animation: none !important; } }
`

export function CandyOffIcon({ size = 24, animate, className, ...props }: CandyOffIconProps) {
  const id = `la-candy-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-candy-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-healed`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path className="la-candy-off__fx-heal" pathLength={1} stroke="#fff" strokeWidth="8" strokeLinecap="butt" d="m2 2 20 20" />
        </mask>
        <clipPath id={`${id}-sweet`}>
          <path d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
        </clipPath>
      </defs>
      <g className="la-candy-off__lines">
        <path d="M10 10v7.9" />
        <path d="M14 6.1v2.243" />
      </g>
      <path d="M11.802 6.145a5 5 0 0 1 6.053 6.053" />
      <path d="m15.5 15.571-.964.964a5 5 0 0 1-7.071 0 5 5 0 0 1 0-7.07l.964-.965" />
      <path className="la-candy-off__end-1" d="M16 7V3a1 1 0 0 1 1.707-.707 2.5 2.5 0 0 0 2.152.717 1 1 0 0 1 1.131 1.131 2.5 2.5 0 0 0 .717 2.152A1 1 0 0 1 21 8h-4" />
      <path className="la-candy-off__end-2" d="M8 17v4a1 1 0 0 1-1.707.707 2.5 2.5 0 0 0-2.152-.717 1 1 0 0 1-1.131-1.131 2.5 2.5 0 0 0-.717-2.152A1 1 0 0 1 3 16h4" />
      <g className="la-candy-off__fx-whole" mask={`url(#${id}-healed)`}>
        <g clipPath={`url(#${id}-sweet)`}>
          <path className="la-candy-off__fx-whole-stripes" d="M10 5v14M14 5v14M18 5v14M22 5v14M26 5v14" />
        </g>
        <path className="la-candy-off__fx-whole-sweet" d="M16.536 7.465a5 5 0 0 0-7.072 0l-2 2a5 5 0 0 0 0 7.07 5 5 0 0 0 7.072 0l2-2a5 5 0 0 0 0-7.07" />
      </g>
      <path className="la-candy-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CandyOffIcon
