import type { SVGProps } from 'react'

export interface LineStyleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dots and dashes close up into solid lines, then the lines snap apart again: first into dashes, then into dots.
const css = `
.la-line-style:hover .la-line-style__dot-l, .la-line-style.la-on .la-line-style__dot-l { animation: la-line-style-dot-l 1.1s linear both; }
.la-line-style:hover .la-line-style__dot-r, .la-line-style.la-on .la-line-style__dot-r { animation: la-line-style-dot-r 1.1s linear both; }
.la-line-style:hover .la-line-style__dash-l, .la-line-style.la-on .la-line-style__dash-l { animation: la-line-style-dash-l 1.1s linear both; }
.la-line-style:hover .la-line-style__dash-r, .la-line-style.la-on .la-line-style__dash-r { animation: la-line-style-dash-r 1.1s linear both; }
@keyframes la-line-style-dot-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  26%, 54% { transform: translateX(5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 82% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@keyframes la-line-style-dot-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  26%, 54% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 82% { transform: translateX(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@keyframes la-line-style-dash-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  26%, 42% { transform: translateX(3px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  58%, 70% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@keyframes la-line-style-dash-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  26%, 42% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  58%, 70% { transform: translateX(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-line-style .la-line-style__dot-l, .la-line-style .la-line-style__dot-r, .la-line-style .la-line-style__dash-l, .la-line-style .la-line-style__dash-r { animation: none !important; } }
`

export function LineStyleIcon({ size = 24, animate, className, ...props }: LineStyleIconProps) {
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
      className={`la-line-style${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M11 5h2" />
      <path className="la-line-style__dash-r" d="M15 12h6" />
      <path className="la-line-style__dot-r" d="M19 5h2" />
      <path className="la-line-style__dash-l" d="M3 12h6" />
      <path d="M3 19h18" />
      <path className="la-line-style__dot-l" d="M3 5h2" />
    </svg>
  )
}

export default LineStyleIcon
