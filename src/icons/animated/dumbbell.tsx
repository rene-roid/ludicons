import type { SVGProps } from 'react'

export interface DumbbellIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Weightlifting: the dumbbell levels out over the head of a little lifter, who buckles at the knees under it, heaves
// it up, dips and heaves it up again, then is gone as it drops back.
const css = `
.la-dumbbell .la-dumbbell__fx-lifter, .la-dumbbell .la-dumbbell__fx-squat, .la-dumbbell .la-dumbbell__fx-stand { opacity: 0; }
.la-dumbbell .la-dumbbell__bell { transform-box: view-box; transform-origin: 12px 12px; }
.la-dumbbell:hover .la-dumbbell__bell, .la-dumbbell.la-on .la-dumbbell__bell { animation: la-dumbbell-bell 1.2s both; }
.la-dumbbell:hover .la-dumbbell__fx-lifter, .la-dumbbell.la-on .la-dumbbell__fx-lifter { animation: la-dumbbell-fx-lifter-show 1.2s steps(1, end) both, la-dumbbell-fx-lifter 1.2s both; }
.la-dumbbell:hover .la-dumbbell__fx-squat, .la-dumbbell.la-on .la-dumbbell__fx-squat { animation: la-dumbbell-fx-squat-show 1.2s steps(1, end) both; }
.la-dumbbell:hover .la-dumbbell__fx-stand, .la-dumbbell.la-on .la-dumbbell__fx-stand { animation: la-dumbbell-fx-stand-show 1.2s steps(1, end) both; }
@keyframes la-dumbbell-bell {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.83% { transform: translateY(-4.4px) rotate(45deg) scale(.7); }
  20.83% { transform: translateY(-4.4px) rotate(45deg) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { transform: translateY(-6.9px) rotate(45deg) scale(.7); }
  43.33% { transform: translateY(-6.9px) rotate(45deg) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: translateY(-4.4px) rotate(45deg) scale(.7); }
  55% { transform: translateY(-4.4px) rotate(45deg) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: translateY(-6.9px) rotate(45deg) scale(.7); }
  77.5% { transform: translateY(-6.9px) rotate(45deg) scale(.7); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17% { transform: none; }
  100% { transform: none; }
}
@keyframes la-dumbbell-fx-lifter-show {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  79.17% { opacity: 0; }
}
@keyframes la-dumbbell-fx-lifter {
  0% { transform: translateY(2.5px); }
  20.83% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.17% { transform: none; }
  43.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: translateY(2.5px); }
  55% { transform: translateY(2.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33% { transform: none; }
  100% { transform: none; }
}
@keyframes la-dumbbell-fx-squat-show {
  0% { opacity: 0; }
  12.5% { opacity: 1; }
  22.92% { opacity: 0; }
  46.67% { opacity: 1; }
  57.08% { opacity: 0; }
}
@keyframes la-dumbbell-fx-stand-show {
  0% { opacity: 0; }
  22.92% { opacity: 1; }
  46.67% { opacity: 0; }
  57.08% { opacity: 1; }
  79.17% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-dumbbell .la-dumbbell__bell, .la-dumbbell .la-dumbbell__fx-lifter, .la-dumbbell .la-dumbbell__fx-squat, .la-dumbbell .la-dumbbell__fx-stand { animation: none !important; } }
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
      <g className="la-dumbbell__fx-lifter">
        <circle className="la-dumbbell__fx-lifter-head" cx="12" cy="11" r="2.2" fill="currentColor" stroke="none" />
        <path className="la-dumbbell__fx-lifter-arms" d="M6.5 11.2 7.8 15.2H16.2L17.5 11.2M12 15.2V18" />
      </g>
      <path className="la-dumbbell__fx-stand" d="M9.2 22.5 12 18 14.8 22.5" />
      <path className="la-dumbbell__fx-squat" d="M9 22.5 8 20 12 20.2 16 20 15 22.5" />
    </svg>
  )
}

export default DumbbellIcon
