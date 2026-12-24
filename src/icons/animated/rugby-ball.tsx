import { type SVGProps, useId } from 'react'

export interface RugbyBallIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A spiral pass: the ball turns about its long axis, so the laces roll across it, narrow away over one side, come
// round again on the other and stop facing you.
const css = `
.la-rugby-ball .la-rugby-ball__laces { transform-box: view-box; transform-origin: 12px 12px; }
.la-rugby-ball:hover .la-rugby-ball__laces, .la-rugby-ball.la-on .la-rugby-ball__laces { animation: la-rugby-ball-laces 0.95s both; }
@keyframes la-rugby-ball-laces {
  0%, 2.11% { transform: none; animation-timing-function: linear; }
  6.21% { transform: rotate(45deg) translateX(0.1px) scale(1, 1) rotate(-45deg); animation-timing-function: linear; }
  10.32% { transform: rotate(45deg) translateX(0.39px) scale(1, 1) rotate(-45deg); animation-timing-function: linear; }
  14.42% { transform: rotate(45deg) translateX(0.89px) scale(0.99, 1) rotate(-45deg); animation-timing-function: linear; }
  18.53% { transform: rotate(45deg) translateX(1.57px) scale(0.98, 0.99) rotate(-45deg); animation-timing-function: linear; }
  22.63% { transform: rotate(45deg) translateX(2.42px) scale(0.95, 0.98) rotate(-45deg); animation-timing-function: linear; }
  26.84% { transform: rotate(45deg) translateX(3.42px) scale(0.89, 0.96) rotate(-45deg); animation-timing-function: linear; }
  30.95% { transform: rotate(45deg) translateX(4.51px) scale(0.8, 0.92) rotate(-45deg); animation-timing-function: linear; }
  35.05% { transform: rotate(45deg) translateX(5.61px) scale(0.67, 0.88) rotate(-45deg); animation-timing-function: linear; }
  39.16% { transform: rotate(45deg) translateX(6.6px) scale(0.5, 0.83) rotate(-45deg); animation-timing-function: linear; }
  43.26% { transform: rotate(45deg) translateX(7.32px) scale(0.27, 0.8) rotate(-45deg); animation-timing-function: linear; }
  47.37% { transform: rotate(45deg) translateX(7.6px) scale(0.01, 0.78) rotate(-45deg); animation-timing-function: steps(1, end); }
  51.47% { transform: rotate(45deg) translateX(-7.32px) scale(0.27, 0.8) rotate(-45deg); animation-timing-function: linear; }
  55.58% { transform: rotate(45deg) translateX(-6.6px) scale(0.5, 0.83) rotate(-45deg); animation-timing-function: linear; }
  59.68% { transform: rotate(45deg) translateX(-5.61px) scale(0.67, 0.88) rotate(-45deg); animation-timing-function: linear; }
  63.79% { transform: rotate(45deg) translateX(-4.51px) scale(0.8, 0.92) rotate(-45deg); animation-timing-function: linear; }
  67.89% { transform: rotate(45deg) translateX(-3.42px) scale(0.89, 0.96) rotate(-45deg); animation-timing-function: linear; }
  72.11% { transform: rotate(45deg) translateX(-2.42px) scale(0.95, 0.98) rotate(-45deg); animation-timing-function: linear; }
  76.21% { transform: rotate(45deg) translateX(-1.57px) scale(0.98, 0.99) rotate(-45deg); animation-timing-function: linear; }
  80.32% { transform: rotate(45deg) translateX(-0.89px) scale(0.99, 1) rotate(-45deg); animation-timing-function: linear; }
  84.42% { transform: rotate(45deg) translateX(-0.39px) scale(1, 1) rotate(-45deg); animation-timing-function: linear; }
  88.53% { transform: rotate(45deg) translateX(-0.1px) scale(1, 1) rotate(-45deg); animation-timing-function: linear; }
  92.63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-rugby-ball .la-rugby-ball__laces { animation: none !important; } }
`

export function RugbyBallIcon({ size = 24, animate, className, ...props }: RugbyBallIconProps) {
  const id = `la-rugby-ball-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-rugby-ball${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ball`}>
          <path d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718-.798-.8-2.778-1.162-5.717-.805" />
        </clipPath>
      </defs>
      <path d="M15.34 2.138A15 15 0 0 0 2.138 15.34c-.357 2.94.004 4.919.805 5.717.798.8 2.778 1.162 5.718.805A15 15 0 0 0 21.862 8.661c.357-2.94-.004-4.92-.805-5.718-.798-.8-2.778-1.162-5.717-.805" />
      <g clipPath={`url(#${id}-ball)`}>
        <g className="la-rugby-ball__laces">
          <path d="m10 10 4 4" />
          <path d="m13 7 4 4" />
          <path d="M17 7 7 17" />
          <path d="m7 13 4 4" />
        </g>
      </g>
    </svg>
  )
}

export default RugbyBallIcon
