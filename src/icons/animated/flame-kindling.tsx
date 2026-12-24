import { type SVGProps, useId } from 'react'

export interface FlameKindlingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lit: the flame ducks and flares up over the sticks, and fire rises in it until it burns solid; it licks to one side
// and the other, and dies down again to a plain flame.
const css = `
.la-flame-kindling .la-flame-kindling__flame { transform-box: view-box; transform-origin: 12px 15px; }
.la-flame-kindling .la-flame-kindling__fx-hot { opacity: 0; }
.la-flame-kindling:hover .la-flame-kindling__flame, .la-flame-kindling.la-on .la-flame-kindling__flame { animation: la-flame-kindling-flame 1.05s both; }
.la-flame-kindling:hover .la-flame-kindling__level, .la-flame-kindling.la-on .la-flame-kindling__level { animation: la-flame-kindling-level 1.05s both; }
.la-flame-kindling:hover .la-flame-kindling__fx-hot, .la-flame-kindling.la-on .la-flame-kindling__fx-hot { animation: la-flame-kindling-hot 1.05s both; }
@keyframes la-flame-kindling-flame {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.48% { transform: scale(1.03, .94); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57% { transform: scale(1, 1.04) skewX(3deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  43.81% { transform: scale(1.01, .98) skewX(-4deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  59.05% { transform: scale(1, 1.04) skewX(2deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.48%, 100% { transform: none; }
}
@keyframes la-flame-kindling-level {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  31.43%, 56.19% { transform: translateY(-17px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  90.48%, 100% { transform: none; }
}
@keyframes la-flame-kindling-hot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-flame-kindling .la-flame-kindling__flame, .la-flame-kindling .la-flame-kindling__level, .la-flame-kindling .la-flame-kindling__fx-hot { animation: none !important; } }
`

export function FlameKindlingIcon({ size = 24, animate, className, ...props }: FlameKindlingIconProps) {
  const id = `la-flame-kindling-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-flame-kindling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-fuel`}>
          <path className="la-flame-kindling__level" d="M-4 16.2c3-1.8 5-1.8 8 0s5 1.8 8 0 5-1.8 8 0 5 1.8 8 0v24H-4z" />
        </clipPath>
      </defs>
      <g className="la-flame-kindling__flame">
        <path d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2" />
        <g clipPath={`url(#${id}-fuel)`}>
          <path className="la-flame-kindling__fx-hot" fill="currentColor" d="M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2" />
        </g>
      </g>
      <path d="m5 22 14-4" />
      <path d="m5 18 14 4" />
    </svg>
  )
}

export default FlameKindlingIcon
