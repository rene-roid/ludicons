import type { SVGProps } from 'react'

export interface FishingHookIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The one that got away: a fish swims in and bites the hook, tugs it up and down twice as the hook swings from its
// eye, then slips off, turns round and darts away.
const css = `
.la-fishing-hook { overflow: visible; }
.la-fishing-hook .la-fishing-hook__fx-in, .la-fishing-hook .la-fishing-hook__fx-out { opacity: 0; }
.la-fishing-hook .la-fishing-hook__hook { transform-box: view-box; transform-origin: 19px 10px; }
.la-fishing-hook .la-fishing-hook__fx-in { transform-box: view-box; transform-origin: 9.5px 9.5px; }
.la-fishing-hook .la-fishing-hook__fx-out { transform-box: view-box; transform-origin: 12px 6.3px; }
.la-fishing-hook:hover .la-fishing-hook__hook, .la-fishing-hook.la-on .la-fishing-hook__hook { animation: la-fishing-hook-hook 1.2s both; }
.la-fishing-hook:hover .la-fishing-hook__fx-in, .la-fishing-hook.la-on .la-fishing-hook__fx-in { animation: la-fishing-hook-fx-in 1.2s both; }
.la-fishing-hook:hover .la-fishing-hook__fx-out, .la-fishing-hook.la-on .la-fishing-hook__fx-out { animation: la-fishing-hook-fx-out 1.2s both; }
@keyframes la-fishing-hook-hook {
  0% { transform: none; }
  22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  50% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86% { transform: none; }
  100% { transform: none; }
}
@keyframes la-fishing-hook-fx-in {
  0% { opacity: 0; transform: translate(8px, -10.2px); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(8px, -10.2px); animation-timing-function: ease-out; }
  21% { opacity: 1; transform: none; }
  59.9% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-fishing-hook-fx-out {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78% { opacity: 1; transform: translate(9px, -11.5px); animation-timing-function: steps(1, end); }
  78.1% { opacity: 0; transform: translate(9px, -11.5px); }
  100% { opacity: 0; transform: translate(9px, -11.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-fishing-hook .la-fishing-hook__hook, .la-fishing-hook .la-fishing-hook__fx-in, .la-fishing-hook .la-fishing-hook__fx-out { animation: none !important; } }
`

export function FishingHookIcon({ size = 24, animate, className, ...props }: FishingHookIconProps) {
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
      className={`la-fishing-hook${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-fishing-hook__hook">
        <path d="m17.586 11.414-5.93 5.93a1 1 0 0 1-8-8l3.137-3.137a.707.707 0 0 1 1.207.5V10" />
        <path d="M20.414 8.586 22 7" />
        <circle cx="19" cy="10" r="2" />
        <g className="la-fishing-hook__fx-in">
          <path className="la-fishing-hook__fx-in-fish" fill="currentColor" stroke="none" transform="translate(9.5 9.5) rotate(-52)" d="M0 0C1.5-2.6 5-3 7-.7L9.8-2.7C9.3-.8 9.3.8 9.8 2.7L7 .7C5 3 1.5 2.6 0 0z" />
        </g>
      </g>
      <g className="la-fishing-hook__fx-out">
        <path className="la-fishing-hook__fx-out-fish" fill="currentColor" stroke="none" transform="translate(15.5 1.8) rotate(128)" d="M0 0C1.5-2.6 5-3 7-.7L9.8-2.7C9.3-.8 9.3.8 9.8 2.7L7 .7C5 3 1.5 2.6 0 0z" />
      </g>
    </svg>
  )
}

export default FishingHookIcon
