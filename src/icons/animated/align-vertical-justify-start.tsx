import type { SVGProps } from 'react'

export interface AlignVerticalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__hitter, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__hitter { animation: la-align-vertical-justify-start-knock .9s both; }
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__kicked, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__kicked { animation: la-align-vertical-justify-start-fly .9s both; }
.la-align-vertical-justify-start:hover .la-align-vertical-justify-start__wall, .la-align-vertical-justify-start.la-on .la-align-vertical-justify-start__wall { animation: la-align-vertical-justify-start-shudder .9s ease-out both; }
@keyframes la-align-vertical-justify-start-knock {
  0% { transform: none; animation-timing-function: ease-out; }
  12% { transform: translateY(1px); animation-timing-function: ease-in; }
  22% { transform: translateY(-2px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@keyframes la-align-vertical-justify-start-fly {
  0% { transform: none; animation-timing-function: ease-out; }
  22% { transform: none; animation-timing-function: ease-out; }
  42% { transform: translateY(-2.2px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  64%, 100% { transform: none; }
}
@keyframes la-align-vertical-justify-start-shudder {
  0% { transform: none; }
  40% { transform: none; }
  46% { transform: translateY(-0.8px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-start .la-align-vertical-justify-start__hitter, .la-align-vertical-justify-start .la-align-vertical-justify-start__kicked, .la-align-vertical-justify-start .la-align-vertical-justify-start__wall { animation: none !important; } }
`

export function AlignVerticalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyStartIconProps) {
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
      className={`la-align-vertical-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-start__hitter" width="14" height="6" x="5" y="16" rx="2" />
      <rect className="la-align-vertical-justify-start__kicked" width="10" height="6" x="7" y="6" rx="2" />
      <path className="la-align-vertical-justify-start__wall" d="M2 2h20" />
    </svg>
  )
}

export default AlignVerticalJustifyStartIcon
