import { type SVGProps } from 'react'

export interface DumbbellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One clean rep: the dumbbell levels out, is pressed up overhead, held there, and is lowered back to where it lay.
const css = `
.la-dumbbell .la-dumbbell__bell { transform-box: view-box; transform-origin: 12px 12px; }
.la-dumbbell:hover .la-dumbbell__bell, .la-dumbbell.la-on .la-dumbbell__bell { animation: la-dumbbell-bell 1.1s both; }
@keyframes la-dumbbell-bell {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25.45%, 29.09% { transform: translateY(4.6px) rotate(45deg) scale(.8); stroke-width: 2.3; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.91%, 61.82% { transform: translateY(-5px) rotate(45deg) scale(.8); stroke-width: 2.3; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  96.36%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-dumbbell .la-dumbbell__bell { animation: none !important; } }
`

export function DumbbellIcon({ size = 24, animate, className, ...props }: DumbbellIconProps) {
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
      className={`la-dumbbell${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-dumbbell__bell">
        <path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z" />
        <path d="m2.5 21.5 1.4-1.4" />
        <path d="m20.1 3.9 1.4-1.4" />
        <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z" />
        <path d="m9.6 14.4 4.8-4.8" />
      </g>
    </svg>
  )
}

export default DumbbellIcon
