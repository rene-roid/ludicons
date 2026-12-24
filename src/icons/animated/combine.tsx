import { type SVGProps, useId } from 'react'

export interface CombineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Three into one: the two sheets behind shoot into the square one after the other, filling it up by half each time,
// the arrow fires the whole lot across and it lands as one solid block; then they fan back out.
const css = `
.la-combine__fx-stock, .la-combine__fx-pipe, .la-combine__fx-head, .la-combine__fx-block { opacity: 0; }
.la-combine:hover .la-combine__near, .la-combine.la-on .la-combine__near { animation: la-combine-near 1.25s both; }
.la-combine:hover .la-combine__far, .la-combine.la-on .la-combine__far { animation: la-combine-far 1.25s both; }
.la-combine:hover .la-combine__pile, .la-combine.la-on .la-combine__pile { animation: la-combine-pile 1.25s both; }
.la-combine:hover .la-combine__fx-stock, .la-combine.la-on .la-combine__fx-stock { animation: la-combine-stock 1.25s both; }
.la-combine:hover .la-combine__arrow, .la-combine.la-on .la-combine__arrow { animation: la-combine-arrow 1.25s both; }
.la-combine:hover .la-combine__fx-pipe, .la-combine.la-on .la-combine__fx-pipe { animation: la-combine-pipe 1.25s both; }
.la-combine:hover .la-combine__fx-head, .la-combine.la-on .la-combine__fx-head { animation: la-combine-head 1.25s both; }
.la-combine:hover .la-combine__one, .la-combine.la-on .la-combine__one { animation: la-combine-one 1.25s both; }
.la-combine:hover .la-combine__fx-block, .la-combine.la-on .la-combine__fx-block { animation: la-combine-block 1.25s both; }
@keyframes la-combine-near {
  0% { transform: translateX(0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  10.4% { transform: translateX(-5px); }
  68.8% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.8%, 100% { transform: translateX(0px); }
}
@keyframes la-combine-far {
  0%, 4.8% { transform: translateX(0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  21.6% { transform: translateX(-10px); }
  68.8% { transform: translateX(-10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  89.6%, 100% { transform: translateX(0px); }
}
@keyframes la-combine-pile {
  0%, 10.4% { transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.2% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.4% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.6%, 100% { transform: translateX(0px); }
}
@keyframes la-combine-stock {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.2% { opacity: 1; transform: translateY(3.5px); }
  21.2% { opacity: 1; transform: translateY(3.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.4% { opacity: 1; transform: none; }
  33.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.2% { opacity: 1; transform: translateY(8.5px); animation-timing-function: steps(1, end); }
  43.28%, 100% { opacity: 0; transform: translateY(8.5px); }
}
@keyframes la-combine-arrow {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  60.8%, 100% { opacity: 1; }
}
@keyframes la-combine-pipe {
  0% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.2% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.385; }
  33.6% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0.385; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  60.8%, 100% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-combine-head {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.2% { opacity: 1; transform: translateX(-3.4px); }
  33.6% { opacity: 1; transform: translateX(-3.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8% { opacity: 1; transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60.8%, 100% { opacity: 0; transform: none; }
}
@keyframes la-combine-one {
  0%, 44.8% { transform: translateX(0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.8% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: translateX(0px); }
}
@keyframes la-combine-block {
  0% { opacity: 0; transform: translateX(-8px); animation-timing-function: steps(1, end); }
  44.4% { opacity: 1; transform: translateX(-7px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.8% { opacity: 1; transform: none; }
  70.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.2% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  87.28%, 100% { opacity: 0; transform: translateY(8px); }
}
@media (prefers-reduced-motion: reduce) { .la-combine .la-combine__near, .la-combine .la-combine__far, .la-combine .la-combine__pile, .la-combine .la-combine__fx-stock, .la-combine .la-combine__arrow, .la-combine .la-combine__fx-pipe, .la-combine .la-combine__fx-head, .la-combine .la-combine__one, .la-combine .la-combine__fx-block { animation: none !important; } }
`

export function CombineIcon({ size = 24, animate, className, ...props }: CombineIconProps) {
  const id = `la-combine-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-combine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect x="3" y="3" width="7" height="7" rx="1" /></clipPath>
        <clipPath id={`${id}-slot`}><rect x="14" y="14" width="7" height="7" rx="1" /></clipPath>
      </defs>
      <g className="la-combine__pile">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <g clipPath={`url(#${id}-top)`}>
          <rect className="la-combine__fx-stock" x="2" y="2" width="9" height="14" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-combine__near" d="M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
      <path className="la-combine__far" d="M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" />
      <g className="la-combine__arrow">
        <path d="m7 15 3 3" />
        <path d="m7 21 3-3H5a2 2 0 0 1-2-2v-2" />
      </g>
      <path className="la-combine__fx-pipe" pathLength={1} d="M3 14v2a2 2 0 0 0 2 2h5" />
      <path className="la-combine__fx-head" d="M7 15l3 3-3 3" />
      <g className="la-combine__one">
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <g clipPath={`url(#${id}-slot)`}>
          <rect className="la-combine__fx-block" x="13" y="13" width="9" height="9" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default CombineIcon
