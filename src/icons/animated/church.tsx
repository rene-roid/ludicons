import type { SVGProps } from 'react'
import { useId } from 'react'

export interface ChurchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The bell tolls: the cross is drawn up into the steeple and the church bell comes down in its place, swings hard
// to one side and the other with its clapper knocking behind, then goes back up and the cross returns.
// Both are clipped to the inside of the steeple. Each toll throws a sound wave off the roof on the side it swings to.
const css = `
.la-church .la-church__fx-bell { opacity: 0; transform: translateY(-11px); }
.la-church .la-church__fx-wave-left, .la-church .la-church__fx-wave-right { opacity: 0; }
.la-church .la-church__fx-bell-swing { transform-box: view-box; transform-origin: 12px 5px; }
.la-church .la-church__fx-bell-clapper { transform-box: view-box; transform-origin: 12px 9px; }
.la-church:hover .la-church__cross, .la-church.la-on .la-church__cross { animation: la-church-cross 1.3s both; }
.la-church:hover .la-church__fx-bell, .la-church.la-on .la-church__fx-bell { animation: la-church-bell 1.3s both; }
.la-church:hover .la-church__fx-bell-swing, .la-church.la-on .la-church__fx-bell-swing { animation: la-church-toll 1.3s both; }
.la-church:hover .la-church__fx-bell-clapper, .la-church.la-on .la-church__fx-bell-clapper { animation: la-church-knock 1.3s both; }
.la-church:hover .la-church__fx-wave-left, .la-church.la-on .la-church__fx-wave-left { animation: la-church-wave-left 1.3s both; }
.la-church:hover .la-church__fx-wave-right, .la-church.la-on .la-church__fx-wave-right { animation: la-church-wave-right 1.3s both; }
@keyframes la-church-wave-left {
  0%, 23% { opacity: 0; transform: translate(.4px, .3px); animation-timing-function: steps(1, end); }
  23.1% { opacity: 1; transform: translate(.4px, .3px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  37% { opacity: 1; transform: translate(-1.1px, -.8px); animation-timing-function: steps(1, end); }
  37.1%, 53% { opacity: 0; transform: translate(.4px, .3px); animation-timing-function: steps(1, end); }
  53.1% { opacity: 1; transform: translate(.4px, .3px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  67% { opacity: 1; transform: translate(-1.1px, -.8px); animation-timing-function: steps(1, end); }
  67.1%, 100% { opacity: 0; transform: translate(-1.1px, -.8px); }
}
@keyframes la-church-wave-right {
  0%, 38% { opacity: 0; transform: translate(-.4px, .3px); animation-timing-function: steps(1, end); }
  38.1% { opacity: 1; transform: translate(-.4px, .3px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  52% { opacity: 1; transform: translate(1.1px, -.8px); animation-timing-function: steps(1, end); }
  52.1%, 67% { opacity: 0; transform: translate(-.4px, .3px); animation-timing-function: steps(1, end); }
  67.1% { opacity: 1; transform: translate(-.4px, .3px); animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  81% { opacity: 1; transform: translate(1.1px, -.8px); animation-timing-function: steps(1, end); }
  81.1%, 100% { opacity: 0; transform: translate(1.1px, -.8px); }
}
@keyframes la-church-cross {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12%, 86% { transform: translateY(-11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100% { transform: none; }
}
@keyframes la-church-bell {
  0%, 7% { opacity: 0; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  7.1% { opacity: 1; transform: translateY(-11px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  89% { opacity: 1; transform: translateY(-11px); animation-timing-function: steps(1, end); }
  89.1%, 100% { opacity: 0; transform: translateY(-11px); }
}
@keyframes la-church-toll {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  27% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42% { transform: rotate(-22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57% { transform: rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  71% { transform: rotate(-20deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  79%, 100% { transform: none; }
}
@keyframes la-church-knock {
  0%, 17% { transform: none; animation-timing-function: ease-in-out; }
  31% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  46% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  61% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  79%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-church .la-church__fx-wave-left, .la-church .la-church__fx-wave-right, .la-church .la-church__cross, .la-church .la-church__fx-bell, .la-church .la-church__fx-bell-swing, .la-church .la-church__fx-bell-clapper { animation: none !important; } }
`

export function ChurchIcon({ size = 24, animate, className, ...props }: ChurchIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-church${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-church-steeple`}>
          <path d="M7 16V7L12 3L17 7V16z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-church-steeple)`}>
        <g className="la-church__cross">
          <path d="M10 9h4" />
          <path d="M12 7v5" />
        </g>
        <g className="la-church__fx-bell" stroke="none" fill="currentColor">
          <g className="la-church__fx-bell-swing">
            <circle className="la-church__fx-bell-clapper" cx="12" cy="12.4" r="1.1" />
            <path className="la-church__fx-bell-dome" d="M12 4.8c1.4 0 2 1.1 2 2.5 0 1.7.2 2.5.8 3.3v.8H9.2v-.8c.6-.8.8-1.6.8-3.3C10 5.9 10.6 4.8 12 4.8z" />
          </g>
        </g>
      </g>
      <path className="la-church__fx-wave-left" d="M3.3 5.6A9 9 0 0 1 5.9 2.1" />
      <path className="la-church__fx-wave-right" d="M20.7 5.6A9 9 0 0 0 18.1 2.1" />
      <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
      <path d="m18 9 3.52 2.147a1 1 0 0 1 .48.854V19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6.999a1 1 0 0 1 .48-.854L6 9" />
      <path d="M6 21V7a1 1 0 0 1 .376-.782l5-3.999a1 1 0 0 1 1.249.001l5 4A1 1 0 0 1 18 7v14" />
    </svg>
  )
}

export default ChurchIcon
