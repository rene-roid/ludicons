import { type SVGProps, useId } from 'react'

export interface RectangleGogglesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Light runs over the visor: the lens darkens from one side to the other, two bright slanted streaks glide across
// it, and it clears again behind them.
const css = `
.la-rectangle-goggles .la-rectangle-goggles__fx-tint { transform: translateX(-57px); }
.la-rectangle-goggles .la-rectangle-goggles__fx-tint { opacity: 0; }
.la-rectangle-goggles:hover .la-rectangle-goggles__fx-tint, .la-rectangle-goggles.la-on .la-rectangle-goggles__fx-tint { animation: la-rectangle-goggles-fx-tint 0.95s both; }
@keyframes la-rectangle-goggles-fx-tint {
  0% { opacity: 1; transform: translateX(-57px); animation-timing-function: cubic-bezier(.25, .1, .45, 1); }
  96.84%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rectangle-goggles .la-rectangle-goggles__fx-tint { animation: none !important; } }
`

export function RectangleGogglesIcon({ size = 24, animate, className, ...props }: RectangleGogglesIconProps) {
  const id = `la-rectangle-goggles-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rectangle-goggles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-lens`}>
          <path d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </clipPath>
      </defs>
      <path d="M20 6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-1.6-.8l-1.6-2.13a1 1 0 0 0-1.6 0L9.6 17.2A2 2 0 0 1 8 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
      <g clipPath={`url(#${id}-lens)`}>
        <path className="la-rectangle-goggles__fx-tint" fill="currentColor" stroke="none" d="M26.5 5h15l-4 14h-15zM44 5h3l-4 14h-3zM49 5h9l-4 14h-9z" />
      </g>
    </svg>
  )
}

export default RectangleGogglesIcon
