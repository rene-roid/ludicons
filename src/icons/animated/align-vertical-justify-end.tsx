import type { SVGProps } from 'react'

export interface AlignVerticalJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__hitter, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__hitter { animation: la-align-vertical-justify-end-knock .9s both; }
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__kicked, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__kicked { animation: la-align-vertical-justify-end-fly .9s both; }
.la-align-vertical-justify-end:hover .la-align-vertical-justify-end__wall, .la-align-vertical-justify-end.la-on .la-align-vertical-justify-end__wall { animation: la-align-vertical-justify-end-shudder .9s ease-out both; }
@keyframes la-align-vertical-justify-end-knock {
  0% { transform: none; animation-timing-function: ease-out; }
  12% { transform: translateY(-1px); animation-timing-function: ease-in; }
  22% { transform: translateY(2px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@keyframes la-align-vertical-justify-end-fly {
  0% { transform: none; animation-timing-function: ease-out; }
  22% { transform: none; animation-timing-function: ease-out; }
  42% { transform: translateY(2.2px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  64%, 100% { transform: none; }
}
@keyframes la-align-vertical-justify-end-shudder {
  0% { transform: none; }
  40% { transform: none; }
  46% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-justify-end .la-align-vertical-justify-end__hitter, .la-align-vertical-justify-end .la-align-vertical-justify-end__kicked, .la-align-vertical-justify-end .la-align-vertical-justify-end__wall { animation: none !important; } }
`

export function AlignVerticalJustifyEndIcon({ size = 24, animate, className, ...props }: AlignVerticalJustifyEndIconProps) {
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
      className={`la-align-vertical-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-justify-end__kicked" width="14" height="6" x="5" y="12" rx="2" />
      <rect className="la-align-vertical-justify-end__hitter" width="10" height="6" x="7" y="2" rx="2" />
      <path className="la-align-vertical-justify-end__wall" d="M2 22h20" />
    </svg>
  )
}

export default AlignVerticalJustifyEndIcon
