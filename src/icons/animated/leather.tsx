import { type SVGProps, useId } from 'react'

export interface LeatherIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rolled out: the hide is rolled up from the bottom, the roll getting thicker as it goes, and is rolled out
// flat again, solid; it lies there for a beat and the ink sinks out of it.
const css = `
.la-leather .la-leather__fx-roll { opacity: 0; }
.la-leather:hover .la-leather__hide, .la-leather.la-on .la-leather__hide { animation: la-leather-hide 1s both; }
.la-leather:hover .la-leather__fx-roll, .la-leather.la-on .la-leather__fx-roll { animation: la-leather-show 1s both; }
.la-leather:hover .la-leather__fx-roll-bar, .la-leather.la-on .la-leather__fx-roll-bar { animation: la-leather-bar 1s both; }
.la-leather:hover .la-leather__fx-roll-to, .la-leather.la-on .la-leather__fx-roll-to { animation: la-leather-to 1s both; }
.la-leather:hover .la-leather__fx-roll-ink, .la-leather.la-on .la-leather__fx-roll-ink { animation: la-leather-ink 1s both; }
@keyframes la-leather-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  2% { opacity: 0; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 1; }
}
@keyframes la-leather-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  97.5%, 100% { opacity: 0; }
}
@keyframes la-leather-bar {
  0% { opacity: 0; stroke-width: 2.2px; stroke-dasharray: .06 9; stroke-dashoffset: -.47; transform: none; animation-timing-function: steps(1, end); }
  2% { opacity: 1; stroke-width: 2.2px; stroke-dasharray: 0.06 9; stroke-dashoffset: -0.47; transform: none; animation-timing-function: linear; }
  7.8% { opacity: 1; stroke-width: 2.43px; stroke-dasharray: 0.4 9; stroke-dashoffset: -0.3; transform: translate(0px, -1.46px); animation-timing-function: linear; }
  12.2% { opacity: 1; stroke-width: 2.82px; stroke-dasharray: 0.99 9; stroke-dashoffset: -0.01; transform: translate(0px, -3.94px); animation-timing-function: linear; }
  16.5% { opacity: 1; stroke-width: 3.3px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -7px); animation-timing-function: linear; }
  20.9% { opacity: 1; stroke-width: 3.78px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -10.06px); animation-timing-function: linear; }
  25.2% { opacity: 1; stroke-width: 4.17px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -12.54px); animation-timing-function: linear; }
  31% { opacity: 1; stroke-width: 4.4px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -14px); animation-timing-function: linear; }
  37% { opacity: 1; stroke-width: 4.4px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -14px); animation-timing-function: linear; }
  42.8% { opacity: 1; stroke-width: 4.17px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -12.54px); animation-timing-function: linear; }
  47.2% { opacity: 1; stroke-width: 3.78px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -10.06px); animation-timing-function: linear; }
  51.5% { opacity: 1; stroke-width: 3.3px; stroke-dasharray: 1.04 9; stroke-dashoffset: 0.02; transform: translate(0px, -7px); animation-timing-function: linear; }
  55.9% { opacity: 1; stroke-width: 2.82px; stroke-dasharray: 0.99 9; stroke-dashoffset: -0.01; transform: translate(0px, -3.94px); animation-timing-function: linear; }
  60.2% { opacity: 1; stroke-width: 2.43px; stroke-dasharray: 0.4 9; stroke-dashoffset: -0.3; transform: translate(0px, -1.46px); animation-timing-function: linear; }
  63.1% { opacity: 1; stroke-width: 2.26px; stroke-dasharray: 0.15 9; stroke-dashoffset: -0.42; transform: translate(0px, -0.39px); animation-timing-function: linear; }
  66% { opacity: 1; stroke-width: 2.2px; stroke-dasharray: 0.06 9; stroke-dashoffset: -0.47; transform: none; animation-timing-function: steps(1, end); }
  66.1%, 100% { opacity: 0; stroke-width: 2.2px; stroke-dasharray: .06 9; stroke-dashoffset: -.47; transform: none; }
}
@keyframes la-leather-to {
  0% { transform: none; animation-timing-function: steps(1, end); }
  2% { transform: translate(0px, -2px); animation-timing-function: linear; }
  7.8% { transform: translate(0px, -3.46px); animation-timing-function: linear; }
  12.2% { transform: translate(0px, -5.94px); animation-timing-function: linear; }
  16.5% { transform: translate(0px, -9px); animation-timing-function: linear; }
  20.9% { transform: translate(0px, -12.06px); animation-timing-function: linear; }
  25.2% { transform: translate(0px, -14.54px); animation-timing-function: linear; }
  31% { transform: translate(0px, -16px); animation-timing-function: linear; }
  37% { transform: translate(0px, -16px); animation-timing-function: linear; }
  42.8% { transform: translate(0px, -14.54px); animation-timing-function: linear; }
  47.2% { transform: translate(0px, -12.06px); animation-timing-function: linear; }
  51.5% { transform: translate(0px, -9px); animation-timing-function: linear; }
  55.9% { transform: translate(0px, -5.94px); animation-timing-function: linear; }
  60.2% { transform: translate(0px, -3.46px); animation-timing-function: linear; }
  63.1% { transform: translate(0px, -2.39px); animation-timing-function: linear; }
  66% { transform: translate(0px, -2px); animation-timing-function: steps(1, end); }
  66.1%, 100% { transform: none; }
}
@keyframes la-leather-ink {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96% { opacity: 1; transform: translate(0px, 22px); animation-timing-function: steps(1, end); }
  96.5%, 100% { opacity: 0; transform: translate(0px, 22px); }
}
@media (prefers-reduced-motion: reduce) { .la-leather .la-leather__hide, .la-leather .la-leather__fx-roll, .la-leather .la-leather__fx-roll-bar, .la-leather .la-leather__fx-roll-to, .la-leather .la-leather__fx-roll-ink { animation: none !important; } }
`

export function LeatherIcon({ size = 24, animate, className, ...props }: LeatherIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const toId = `la-leather-to-${uid}`
  const hideId = `la-leather-hide-${uid}`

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
      className={`la-leather${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={toId}>
          <path className="la-leather__fx-roll-to" d="M0 0h24v24H0z" />
        </clipPath>
        <clipPath id={hideId}>
          <path d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522z" />
        </clipPath>
      </defs>
      <path className="la-leather__hide" d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522" />
      <g className="la-leather__fx-roll">
        <g clipPath={`url(#${toId})`}>
          <path className="la-leather__fx-roll-in" d="M17.924 4.852a3 3 0 0 1-3.756-1.87C13.987 2.46 13.554 2 13.002 2h-2.004c-.552 0-.985.46-1.166.982a3 3 0 0 1-3.755 1.871c-.642-.21-1.463-.082-1.764.522l-.63 1.26c-.246.494-.038 1.087.396 1.427a5 5 0 0 1 0 7.875c-.434.34-.642.934-.396 1.427l.799 1.598c.309.618 1.152.74 1.774.438a4 4 0 0 1 5.584 2.479.17.17 0 0 0 .319 0 4 4 0 0 1 5.586-2.479c.621.303 1.464.181 1.773-.437l.8-1.598c.246-.493.038-1.087-.397-1.427a5 5 0 0 1 0-7.877c.435-.34.643-.934.396-1.428l-.63-1.259c-.301-.603-1.122-.731-1.763-.522" />
          <g clipPath={`url(#${hideId})`}>
            <path className="la-leather__fx-roll-ink" fill="currentColor" stroke="none" d="M3 1h18v21H3z" />
          </g>
        </g>
        <path className="la-leather__fx-roll-bar" pathLength={1} d="M4.6 22h14.8" />
      </g>
    </svg>
  )
}

export default LeatherIcon
