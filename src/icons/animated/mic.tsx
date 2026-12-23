import type { SVGProps } from 'react'

export interface MicIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spoken into: the mic tips toward the speaker and the level leaps up inside the capsule, half way on the first word
// and to the very top on the second, then drains as the mic stands up again.
const css = `
.la-mic .la-mic__tip { transform-box: view-box; transform-origin: 12px 22px; }
.la-mic .la-mic__fx-level { opacity: 0; }
.la-mic:hover .la-mic__tip, .la-mic.la-on .la-mic__tip { animation: la-mic-tip 1.1s both; }
.la-mic:hover .la-mic__fx-level, .la-mic.la-on .la-mic__fx-level { animation: la-mic-level 1.1s both; }
@keyframes la-mic-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18%, 62% { transform: rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-mic-level {
  0%, 12% { opacity: 0; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  12.1% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24% { opacity: 1; stroke-dasharray: .5 2; animation-timing-function: ease-in-out; }
  34% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 58% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  78% { opacity: 1; stroke-dasharray: .01 2; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 0; stroke-dasharray: .01 2; }
}
@media (prefers-reduced-motion: reduce) { .la-mic .la-mic__tip, .la-mic .la-mic__fx-level { animation: none !important; } }
`

export function MicIcon({ size = 24, animate, className, ...props }: MicIconProps) {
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
      className={`la-mic${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mic__tip">
        <path d="M12 19v3" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <rect x="9" y="2" width="6" height="13" rx="3" />
        <path className="la-mic__fx-level" pathLength={1} strokeWidth={5} d="M12 12V5" />
      </g>
    </svg>
  )
}

export default MicIcon
