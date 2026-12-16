import type { SVGProps } from 'react'

export interface CircleEllipsisIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the three dots hop up one after another from the left in a wave, twice, like a chat typing indicator,
// and settle back on their line. The ring is the speech bubble and holds still.
const css = `
.la-circle-ellipsis:hover .la-circle-ellipsis__l, .la-circle-ellipsis.la-on .la-circle-ellipsis__l { animation: la-circle-ellipsis-hop-l 1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__m, .la-circle-ellipsis.la-on .la-circle-ellipsis__m { animation: la-circle-ellipsis-hop-m 1s both; }
.la-circle-ellipsis:hover .la-circle-ellipsis__r, .la-circle-ellipsis.la-on .la-circle-ellipsis__r { animation: la-circle-ellipsis-hop-r 1s both; }
@keyframes la-circle-ellipsis-hop-l {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  15% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  26%, 48% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  59% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  70%, 100% { transform: none; }
}
@keyframes la-circle-ellipsis-hop-m {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  24% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  35%, 57% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  68% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  79%, 100% { transform: none; }
}
@keyframes la-circle-ellipsis-hop-r {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  33% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  44%, 66% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .4, 1); }
  77% { transform: translateY(-3.4px); animation-timing-function: cubic-bezier(.6, 0, .8, .3); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-ellipsis .la-circle-ellipsis__l, .la-circle-ellipsis .la-circle-ellipsis__m, .la-circle-ellipsis .la-circle-ellipsis__r { animation: none !important; } }
`

export function CircleEllipsisIcon({ size = 24, animate, className, ...props }: CircleEllipsisIconProps) {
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
      className={`la-circle-ellipsis${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-ellipsis__r" d="M17 12h.01" />
      <path className="la-circle-ellipsis__m" d="M12 12h.01" />
      <path className="la-circle-ellipsis__l" d="M7 12h.01" />
    </svg>
  )
}

export default CircleEllipsisIcon
