import { type SVGProps } from 'react'

export interface ArmchairIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone plops down into it: the chair squashes onto its legs, springs back up and settles.
const css = `
.la-armchair__seat { transform-box: view-box; transform-origin: 12px 18px; }
.la-armchair:hover .la-armchair__seat, .la-armchair.la-on .la-armchair__seat { animation: la-armchair-plop .75s ease-in-out both; }
@keyframes la-armchair-plop {
  0%, 100% { transform: none; }
  10% { transform: scale(.99, 1.02); }
  30% { transform: scale(1.035, .92); }
  52% { transform: scale(.985, 1.035); }
  72% { transform: scale(1.01, .985); }
  86% { transform: scale(.997, 1.005); }
}
@media (prefers-reduced-motion: reduce) { .la-armchair .la-armchair__seat { animation: none !important; } }
`

export function ArmchairIcon({ size = 24, animate, className, ...props }: ArmchairIconProps) {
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
      className={`la-armchair${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-armchair__seat">
        <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
        <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" />
      </g>
      <path d="M5 18v2" />
      <path d="M19 18v2" />
    </svg>
  )
}

export default ArmchairIcon
