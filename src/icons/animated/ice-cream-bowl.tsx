import { useId, type SVGProps } from 'react'

export interface IceCreamBowlIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fresh scoops: the three scoops melt down into the bowl until it is full, it is slurped empty, and three new
// scoops plop in one after another, the bowl dipping under each. They drop in from above the frame.
const css = `
.la-ice-cream-bowl { overflow: visible; }
.la-ice-cream-bowl .la-ice-cream-bowl__fx-stand { opacity: 0; }
.la-ice-cream-bowl .la-ice-cream-bowl__fx-scoop { opacity: 0; }
.la-ice-cream-bowl .la-ice-cream-bowl__fx-scoop-a { transform-box: view-box; transform-origin: 8.5px 11px; }
.la-ice-cream-bowl .la-ice-cream-bowl__scoop-b { transform-box: view-box; transform-origin: 15.5px 11px; }
.la-ice-cream-bowl .la-ice-cream-bowl__scoop-c { transform-box: view-box; transform-origin: 12px 6.5px; }
.la-ice-cream-bowl .la-ice-cream-bowl__fx-melt { opacity: 0; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__all, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__all { animation: la-ice-cream-bowl-all 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__dish, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__dish { animation: la-ice-cream-bowl-dish 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__fx-stand, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__fx-stand { animation: la-ice-cream-bowl-stand 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__fx-scoop, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__fx-scoop { animation: la-ice-cream-bowl-scoop 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__fx-scoop-a, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__fx-scoop-a { animation: la-ice-cream-bowl-scoop-a 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__scoop-b, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__scoop-b { animation: la-ice-cream-bowl-scoop-b 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__scoop-c, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__scoop-c { animation: la-ice-cream-bowl-scoop-c 1.2s both; }
.la-ice-cream-bowl:hover .la-ice-cream-bowl__fx-melt, .la-ice-cream-bowl.la-on .la-ice-cream-bowl__fx-melt { animation: la-ice-cream-bowl-melt 1.2s both; }
@keyframes la-ice-cream-bowl-all {
  0%, 56% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64% { transform: none; animation-timing-function: steps(1, end); }
  67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75% { transform: none; animation-timing-function: steps(1, end); }
  78% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81% { transform: translateY(0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-ice-cream-bowl-dish {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1% { opacity: 0; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 1; }
}
@keyframes la-ice-cream-bowl-stand {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-ice-cream-bowl-scoop {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-ice-cream-bowl-scoop-a {
  0%, 6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  28% { opacity: 1; transform: translateY(0px) scale(1.12, .1); animation-timing-function: steps(1, end); }
  28.1% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  56%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ice-cream-bowl-scoop-b {
  0%, 6% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  28% { opacity: 1; transform: translateY(0px) scale(1.12, .1); animation-timing-function: steps(1, end); }
  28.1% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  56% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ice-cream-bowl-scoop-c {
  0%, 0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .8); }
  24% { opacity: 1; transform: translateY(4.5px) scale(1.12, .1); animation-timing-function: steps(1, end); }
  24.1% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  67% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  78%, 100% { opacity: 1; transform: none; }
}
@keyframes la-ice-cream-bowl-melt {
  0% { opacity: 0; transform: translateY(6.5px); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translateY(6.5px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  28% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  44% { opacity: 1; transform: translateY(6.5px); animation-timing-function: steps(1, end); }
  44.1%, 100% { opacity: 0; transform: translateY(6.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-ice-cream-bowl .la-ice-cream-bowl__all, .la-ice-cream-bowl .la-ice-cream-bowl__dish, .la-ice-cream-bowl .la-ice-cream-bowl__fx-stand, .la-ice-cream-bowl .la-ice-cream-bowl__fx-scoop, .la-ice-cream-bowl .la-ice-cream-bowl__fx-scoop-a, .la-ice-cream-bowl .la-ice-cream-bowl__scoop-b, .la-ice-cream-bowl .la-ice-cream-bowl__scoop-c, .la-ice-cream-bowl .la-ice-cream-bowl__fx-melt { animation: none !important; } }
`

export function IceCreamBowlIcon({ size = 24, animate, className, ...props }: IceCreamBowlIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const bowl = `la-ice-cream-bowl-bowl-${id}`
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
      className={`la-ice-cream-bowl${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={bowl}>
          <path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6" />
        </clipPath>
      </defs>
      <g className="la-ice-cream-bowl__all">
        <path className="la-ice-cream-bowl__dish" d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0" />
        {/* the same dish and first scoop, apart */}
        <path className="la-ice-cream-bowl__fx-stand" d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3" />
        <g className="la-ice-cream-bowl__fx-scoop">
          <path className="la-ice-cream-bowl__fx-scoop-a" d="M5.14 11a3.5 3.5 0 1 1 6.71 0" />
        </g>
        <path className="la-ice-cream-bowl__scoop-b" d="M12.14 11a3.5 3.5 0 1 1 6.71 0" />
        <path className="la-ice-cream-bowl__scoop-c" d="M15.5 6.5a3.5 3.5 0 1 0-7 0" />
        <g clipPath={`url(#${bowl})`}>
          <path className="la-ice-cream-bowl__fx-melt" fill="currentColor" stroke="none" d="M3 11h18v8H3z" />
        </g>
      </g>
    </svg>
  )
}

export default IceCreamBowlIcon
