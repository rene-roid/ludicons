import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__hitter, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__hitter { animation: la-align-horizontal-justify-start-knock .9s both; }
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__kicked, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__kicked { animation: la-align-horizontal-justify-start-fly .9s both; }
.la-align-horizontal-justify-start:hover .la-align-horizontal-justify-start__wall, .la-align-horizontal-justify-start.la-on .la-align-horizontal-justify-start__wall { animation: la-align-horizontal-justify-start-shudder .9s ease-out both; }
@keyframes la-align-horizontal-justify-start-knock {
  0% { transform: none; animation-timing-function: ease-out; }
  12% { transform: translateX(1px); animation-timing-function: ease-in; }
  22% { transform: translateX(-2px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@keyframes la-align-horizontal-justify-start-fly {
  0% { transform: none; animation-timing-function: ease-out; }
  22% { transform: none; animation-timing-function: ease-out; }
  42% { transform: translateX(-2.2px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  64%, 100% { transform: none; }
}
@keyframes la-align-horizontal-justify-start-shudder {
  0% { transform: none; }
  40% { transform: none; }
  46% { transform: translateX(-0.8px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-start .la-align-horizontal-justify-start__hitter, .la-align-horizontal-justify-start .la-align-horizontal-justify-start__kicked, .la-align-horizontal-justify-start .la-align-horizontal-justify-start__wall { animation: none !important; } }
`

export function AlignHorizontalJustifyStartIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyStartIconProps) {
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
      className={`la-align-horizontal-justify-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-start__kicked" width="6" height="14" x="6" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-start__hitter" width="6" height="10" x="16" y="7" rx="2" />
      <path className="la-align-horizontal-justify-start__wall" d="M2 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyStartIcon
