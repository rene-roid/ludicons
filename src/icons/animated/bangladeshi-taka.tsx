import type { SVGProps } from 'react'

export interface BangladeshiTakaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Roly-poly toy: the taka stands on its round belly like a weighted toy. Flicked on the head, it rolls far
// over on its bottom, swings back past upright and rocks to a stop, the crossbar flailing a beat behind like
// arms. It rolls (translates by radius × angle) instead of pivoting, so the belly stays on the floor.
const css = `
.la-bangladeshi-taka .la-bangladeshi-taka__toy { transform-box: view-box; transform-origin: 14px 17px; }
.la-bangladeshi-taka .la-bangladeshi-taka__bar { transform-box: view-box; transform-origin: 10px 9px; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__toy, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__toy { animation: la-bangladeshi-taka-rock 1.2s both; }
.la-bangladeshi-taka:hover .la-bangladeshi-taka__bar, .la-bangladeshi-taka.la-on .la-bangladeshi-taka__bar { animation: la-bangladeshi-taka-flail 1.2s both; }
@keyframes la-bangladeshi-taka-rock {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateX(-.35px) rotate(-4deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { transform: translateX(1.75px) rotate(20deg); animation-timing-function: ease-in-out; }
  42% { transform: translateX(-1.31px) rotate(-15deg); animation-timing-function: ease-in-out; }
  57% { transform: translateX(.87px) rotate(10deg); animation-timing-function: ease-in-out; }
  70% { transform: translateX(-.52px) rotate(-6deg); animation-timing-function: ease-in-out; }
  81% { transform: translateX(.26px) rotate(3deg); animation-timing-function: ease-in-out; }
  90% { transform: translateX(-.09px) rotate(-1deg); animation-timing-function: ease-in-out; }
  100% { transform: none; }
}
@keyframes la-bangladeshi-taka-flail {
  0%, 10% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  31% { transform: rotate(10deg); animation-timing-function: ease-in-out; }
  47% { transform: rotate(-8deg); animation-timing-function: ease-in-out; }
  61% { transform: rotate(5deg); animation-timing-function: ease-in-out; }
  74% { transform: rotate(-3deg); animation-timing-function: ease-in-out; }
  85% { transform: rotate(1deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bangladeshi-taka .la-bangladeshi-taka__toy, .la-bangladeshi-taka .la-bangladeshi-taka__bar { animation: none !important; } }
`

export function BangladeshiTakaIcon({ size = 24, animate, className, ...props }: BangladeshiTakaIconProps) {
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
      className={`la-bangladeshi-taka${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-bangladeshi-taka__toy">
        <path d="M6 5a2 2 0 0 1 4 0v12a4 4 0 0 0 8 0 2 2 0 0 0-4 0" />
        <path className="la-bangladeshi-taka__bar" d="M6 9h12" />
      </g>
    </svg>
  )
}

export default BangladeshiTakaIcon
