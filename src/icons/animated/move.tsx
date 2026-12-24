import type { SVGProps } from 'react'

export interface MoveIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Free to go anywhere: the point where the lines cross is taken for one smooth round, right, up, left and down, and
// brought back to the middle. The two lines slide like the rails of a plotter, so every arrow keeps pointing its
// way.
const css = `
.la-move:hover .la-move__upright, .la-move.la-on .la-move__upright { animation: la-move-upright 0.92s both; }
.la-move:hover .la-move__level, .la-move.la-on .la-move__level { animation: la-move-level 0.92s both; }
@keyframes la-move-upright {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.65% { transform: translate(3.2px, 0px); animation-timing-function: cubic-bezier(.47, 0, .75, .72); }
  40.22% { transform: none; animation-timing-function: cubic-bezier(.39, .58, .57, 1); }
  59.78% { transform: translate(-3.2px, 0px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  83.7%, 100% { transform: none; }
}
@keyframes la-move-level {
  0%, 20.65% { transform: none; animation-timing-function: cubic-bezier(.39, .58, .57, 1); }
  40.22% { transform: translate(0px, -3.2px); animation-timing-function: cubic-bezier(.47, 0, .75, .72); }
  59.78% { transform: none; animation-timing-function: cubic-bezier(.39, .58, .57, 1); }
  79.35% { transform: translate(0px, 3.2px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  98.91%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-move .la-move__upright, .la-move .la-move__level { animation: none !important; } }
`

export function MoveIcon({ size = 24, animate, className, ...props }: MoveIconProps) {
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
      className={`la-move${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-move__upright">
        <path d="M12 2v20" />
        <path d="m15 19-3 3-3-3" />
        <path d="m9 5 3-3 3 3" />
      </g>
      <g className="la-move__level">
        <path d="m19 9 3 3-3 3" />
        <path d="M2 12h20" />
        <path d="m5 9-3 3 3 3" />
      </g>
    </svg>
  )
}

export default MoveIcon
