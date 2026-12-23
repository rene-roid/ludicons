import type { SVGProps } from 'react'

export interface NutIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Cracked open: a crack zigzags up the shell in two sharp cracks, the shell bursts apart at the tip and shows the
// solid kernel inside, then it snaps shut again.
const css = `
.la-nut .la-nut__fx-crack { opacity: 0; }
.la-nut .la-nut__fx-half-a { opacity: 0; transform-box: view-box; transform-origin: 11.5px 12px; }
.la-nut .la-nut__fx-half-b { opacity: 0; transform-box: view-box; transform-origin: 11.5px 12px; }
.la-nut .la-nut__fx-kernel { opacity: 0; transform-box: view-box; transform-origin: 15.8px 15.8px; }
.la-nut:hover .la-nut__all, .la-nut.la-on .la-nut__all { animation: la-nut-all 1.15s both; }
.la-nut:hover .la-nut__shell, .la-nut.la-on .la-nut__shell { animation: la-nut-shell 1.15s both; }
.la-nut:hover .la-nut__fx-crack, .la-nut.la-on .la-nut__fx-crack { animation: la-nut-crack 1.15s both; }
.la-nut:hover .la-nut__fx-half-a, .la-nut.la-on .la-nut__fx-half-a { animation: la-nut-half-a 1.15s both; }
.la-nut:hover .la-nut__fx-half-b, .la-nut.la-on .la-nut__fx-half-b { animation: la-nut-half-b 1.15s both; }
.la-nut:hover .la-nut__fx-kernel, .la-nut.la-on .la-nut__fx-kernel { animation: la-nut-kernel 1.15s both; }
@keyframes la-nut-all {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14% { transform: none; animation-timing-function: steps(1, end); }
  16% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 100% { transform: none; }
}
@keyframes la-nut-shell {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  30% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-nut-crack {
  0% { opacity: 0; stroke-dasharray: .2 2;  animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: .2 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: steps(1, end); }
  16% { opacity: 1; stroke-dasharray: .55 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  21% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  30%, 100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-nut-half-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: rotate(-7.700000000000001deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: rotate(-14deg); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: rotate(-14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nut-half-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: rotate(7.700000000000001deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: rotate(14deg); animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: rotate(14deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nut-kernel {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  76.1%, 100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-nut .la-nut__all, .la-nut .la-nut__shell, .la-nut .la-nut__fx-crack, .la-nut .la-nut__fx-half-a, .la-nut .la-nut__fx-half-b, .la-nut .la-nut__fx-kernel { animation: none !important; } }
`

export function NutIcon({ size = 24, animate, className, ...props }: NutIconProps) {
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
      className={`la-nut${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-nut__all">
        <path className="la-nut__shell" d="M16.847 5.847 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-1 1h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20l-3.155-3.153" />
        <path className="la-nut__fx-crack" pathLength={1} d="M20.6 20.6 18.2 16.5 15.6 18.2 13.9 13.6" />
        <path className="la-nut__fx-half-a" d="M18.4 7.4 20 9a7.23 7.23 0 0 1 1.551 7.516C21.241 17.352 21 17.932 21 19v1a1 1 0 0 1-.293.707" />
        <path className="la-nut__fx-half-b" d="M20.707 20.707A1 1 0 0 1 20 21h-1c-1.069 0-1.648.242-2.485.552A7.2 7.2 0 0 1 9.002 20L7.4 18.4" />
        <path className="la-nut__fx-kernel" fill="currentColor" stroke="none" d="M12.6 12.6c2.2-1 4.9-.4 6.2 1.4 1.4 1.9.9 4-.1 5-1 1-3.2 1.5-5 .1-1.9-1.4-2.3-4.2-1.1-6.5z" />
        <path d="M18.21 5.43c-1.71.69-5.07 1.07-6.71 1.07.46 1.38.91 2.74.61 4.88a.88.88 0 0 1-.73.74c-1.78.28-3.54-.17-4.88-.62 0 1.64-.38 5-1.07 6.71-.21.52-.82.55-1.17.12A10 10 0 0 1 18.33 4.26c.43.35.4.97-.12 1.17" />
        <path d="M4.93 4.93 3 3a.7.7 0 0 1 0-1" />
      </g>
    </svg>
  )
}

export default NutIcon
