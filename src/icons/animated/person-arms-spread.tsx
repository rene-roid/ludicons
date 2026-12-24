import type { SVGProps } from 'react'

export interface PersonArmsSpreadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Open to all, like circle-person-arms-spread: the arms sink to the sides, sweep out and up past the shoulders and come down to
// rest, spread wide. The arms are one path, so each one swings as a copy of its own.
const css = `
.la-person-arms-spread .la-person-arms-spread__fx-arms { opacity: 0; }
.la-person-arms-spread .la-person-arms-spread__arm-l, .la-person-arms-spread .la-person-arms-spread__arm-r { transform-box: view-box; transform-origin: 12px 8px; }
.la-person-arms-spread:hover .la-person-arms-spread__arms, .la-person-arms-spread.la-on .la-person-arms-spread__arms { animation: la-person-arms-spread-arms 0.95s both; }
.la-person-arms-spread:hover .la-person-arms-spread__fx-arms, .la-person-arms-spread.la-on .la-person-arms-spread__fx-arms { animation: la-person-arms-spread-fx-arms 0.95s both; }
.la-person-arms-spread:hover .la-person-arms-spread__arm-l, .la-person-arms-spread.la-on .la-person-arms-spread__arm-l { animation: la-person-arms-spread-arm-l 0.95s both; }
.la-person-arms-spread:hover .la-person-arms-spread__arm-r, .la-person-arms-spread.la-on .la-person-arms-spread__arm-r { animation: la-person-arms-spread-arm-r 0.95s both; }
@keyframes la-person-arms-spread-arms {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 1; }
}
@keyframes la-person-arms-spread-fx-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.95%, 100% { opacity: 0; }
}
@keyframes la-person-arms-spread-arm-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.26% { transform: rotate(-60deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.95%, 67.37% { transform: rotate(28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { transform: none; }
}
@keyframes la-person-arms-spread-arm-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.26% { transform: rotate(60deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  58.95%, 67.37% { transform: rotate(-28deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-arms-spread .la-person-arms-spread__arms, .la-person-arms-spread .la-person-arms-spread__fx-arms, .la-person-arms-spread .la-person-arms-spread__arm-l, .la-person-arms-spread .la-person-arms-spread__arm-r { animation: none !important; } }
`

export function PersonArmsSpreadIcon({ size = 24, animate, className, ...props }: PersonArmsSpreadIconProps) {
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
      className={`la-person-arms-spread${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="4" r="1" fill="currentColor" />
      <path d="M12 8v6" />
      <path d="m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21" />
      <path className="la-person-arms-spread__arms" d="M5 6s3.5 2 7 2 7-2 7-2" />
      <g className="la-person-arms-spread__fx-arms">
        <path className="la-person-arms-spread__fx-arms-s la-person-arms-spread__arm-l" d="M5 6s3.5 2 7 2" />
        <path className="la-person-arms-spread__fx-arms-s la-person-arms-spread__arm-r" d="M12 8c3.5 0 7-2 7-2" />
      </g>
    </svg>
  )
}

export default PersonArmsSpreadIcon
