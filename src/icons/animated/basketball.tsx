import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BasketballIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing but net: the ball is shot high up and away, hangs above the hoop, drops clean through it so the net
// bellies out, and comes bouncing back up to you.
const css = `
.la-basketball .la-basketball__fx-hoop, .la-basketball .la-basketball__fx-net { opacity: 0; }
.la-basketball .la-basketball__ball { transform-box: view-box; transform-origin: 12px 12px; }
.la-basketball .la-basketball__fx-hoop { transform-box: view-box; transform-origin: 12px 11px; }
.la-basketball .la-basketball__fx-net { transform-box: view-box; transform-origin: 12px 11px; }
.la-basketball:hover .la-basketball__ball, .la-basketball.la-on .la-basketball__ball { animation: la-basketball-ball 1040ms both; }
.la-basketball:hover .la-basketball__fx-hoop, .la-basketball.la-on .la-basketball__fx-hoop { animation: la-basketball-fx-hoop 1040ms both; }
.la-basketball:hover .la-basketball__fx-net, .la-basketball.la-on .la-basketball__fx-net { animation: la-basketball-fx-net 1040ms both; }
@keyframes la-basketball-ball {
  0% { transform: none; animation-timing-function: ease-out; }
  27.88% { transform: translate(0, -7.4px) rotate(-170deg) scale(0.34); animation-timing-function: steps(1, end); }
  31.73% { transform: translate(0, -7.4px) rotate(-180deg) scale(0.34); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  43.27% { transform: rotate(-200deg) scale(0.34); animation-timing-function: linear; }
  55.77% { transform: translate(0, 7.6px) rotate(-230deg) scale(0.34); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.81% { transform: rotate(-360deg); animation-timing-function: steps(1, end); }
  79.9% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-basketball-fx-hoop {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.27% { opacity: 1; transform: scale(0.3, 1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57.69% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-basketball-fx-net {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  18.27% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: scale(1.12, 1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  57.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  57.69% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-basketball .la-basketball__ball, .la-basketball .la-basketball__fx-hoop, .la-basketball .la-basketball__fx-net { animation: none !important; } }
`

export function BasketballIcon({ size = 24, animate, className, ...props }: BasketballIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-basketball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-basketball-front-${id}`}><rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /><circle className="la-basketball__ball" cx="12" cy="12" r="12" fill="#000" stroke="none" /></mask>
      </defs>
      <g className="la-basketball__ball">
        <path d="M19 4.9 5 19.1" />
        <path d="M2 12A10 10 0 0 0 12 2" />
        <path d="M22 12a10 10 0 0 0-10 10" />
        <path d="m5 4.9 14 14.2" />
        <circle cx="12" cy="12" r="10" />
      </g>
      <path className="la-basketball__fx-hoop" d="M5.5 11h13" />
      <path className="la-basketball__fx-net" mask={`url(#la-basketball-front-${id})`} strokeWidth={1.5} d="m7 12.8 2.3 6.4M17 12.8l-2.3 6.4M10.3 12.8l1.7 4.7 1.7-4.7" />
    </svg>
  )
}

export default BasketballIcon
