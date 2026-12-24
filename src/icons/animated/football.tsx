import { type SVGProps, useId } from 'react'

export interface FootballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolling: the ball turns two fifths of the way round, slowing to a stop, while its patches turn black from the
// middle one outwards, as on the classic ball, and clear again in the same order.
const css = `
.la-football .la-football__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-football .la-football__fx-flood, .la-football .la-football__fx-clear { transform: scale(0); transform-box: view-box; transform-origin: 12px 12px; }
.la-football .la-football__fx-patches { opacity: 0; }
.la-football:hover .la-football__ball, .la-football.la-on .la-football__ball { animation: la-football-ball 1.05s both; }
.la-football:hover .la-football__fx-flood, .la-football.la-on .la-football__fx-flood { animation: la-football-flood 1.05s both; }
.la-football:hover .la-football__fx-clear, .la-football.la-on .la-football__fx-clear { animation: la-football-clear 1.05s both; }
.la-football:hover .la-football__fx-patches, .la-football.la-on .la-football__fx-patches { animation: la-football-patches 1.05s both; }
@keyframes la-football-ball {
  0% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  94.29% { transform: rotate(144deg); animation-timing-function: steps(1, end); }
  94.48%, 100% { transform: none; }
}
@keyframes la-football-flood {
  0%, 5.71% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  34.29% { transform: none; animation-timing-function: steps(1, end); }
  94.86%, 100% { transform: scale(0); }
}
@keyframes la-football-clear {
  0%, 58.1% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  89.52% { transform: none; animation-timing-function: steps(1, end); }
  94.86%, 100% { transform: scale(0); }
}
@keyframes la-football-patches {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.29%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-football .la-football__ball, .la-football .la-football__fx-flood, .la-football .la-football__fx-clear, .la-football .la-football__fx-patches { animation: none !important; } }
`

export function FootballIcon({ size = 24, animate, className, ...props }: FootballIconProps) {
  const id = `la-football-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-football${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-round`}>
          <circle cx="12" cy="12" r="10" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-football__fx-flood" cx="12" cy="12" r="11" fill="#fff" stroke="none" />
          <circle className="la-football__fx-clear" cx="12" cy="12" r="11" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-football__ball">
        <path d="m12 7.055-4.703 3.417-2.905-.944" />
        <path d="m15.651 21.312 1.051-2.84-1.795-2.471 1.797-5.53L12 7.056V4" />
        <path d="m16.702 18.472 3.026-.122" />
        <path d="m16.704 10.472 2.905-.944.819-2.915" />
        <path d="m19.609 9.528 2.376 1.877" />
        <path d="m3.573 6.612.819 2.916-2.376 1.877" />
        <path d="M7.297 10.472 9.094 16h5.813" />
        <path d="m8.35 21.312-1.052-2.84-3.026-.122" />
        <path d="m9.094 16-1.796 2.472" />
        <path d="M9.48 2.32 12 4l2.52-1.68" />
        <g mask={`url(#${id}-ink)`}>
          <g clipPath={`url(#${id}-round)`}>
            <path className="la-football__fx-patches" fill="currentColor" stroke="none" d="M7.297 10.472 12 7.055l4.703 3.417-1.796 5.53H9.094zM9.48 2.32 12 4l2.52-1.68L12 0zM20.428 6.613l-.819 2.915 2.376 1.877L24 9zM19.728 18.35l-3.026.122-1.051 2.84L19 22zM8.35 21.312l-1.052-2.84-3.026-.122L5 22zM3.573 6.612l.819 2.916-2.376 1.877L0 9z" />
          </g>
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FootballIcon
