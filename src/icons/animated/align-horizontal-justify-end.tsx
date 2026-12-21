import type { SVGProps } from 'react'

export interface AlignHorizontalJustifyEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__hitter, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__hitter { animation: la-align-horizontal-justify-end-knock .9s both; }
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__kicked, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__kicked { animation: la-align-horizontal-justify-end-fly .9s both; }
.la-align-horizontal-justify-end:hover .la-align-horizontal-justify-end__wall, .la-align-horizontal-justify-end.la-on .la-align-horizontal-justify-end__wall { animation: la-align-horizontal-justify-end-shudder .9s ease-out both; }
@keyframes la-align-horizontal-justify-end-knock {
  0% { transform: none; animation-timing-function: ease-out; }
  12% { transform: translateX(-1px); animation-timing-function: ease-in; }
  22% { transform: translateX(2px); animation-timing-function: ease-out; }
  40%, 100% { transform: none; }
}
@keyframes la-align-horizontal-justify-end-fly {
  0% { transform: none; animation-timing-function: ease-out; }
  22% { transform: none; animation-timing-function: ease-out; }
  42% { transform: translateX(2.2px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  64%, 100% { transform: none; }
}
@keyframes la-align-horizontal-justify-end-shudder {
  0% { transform: none; }
  40% { transform: none; }
  46% { transform: translateX(0.8px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  66%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-justify-end .la-align-horizontal-justify-end__hitter, .la-align-horizontal-justify-end .la-align-horizontal-justify-end__kicked, .la-align-horizontal-justify-end .la-align-horizontal-justify-end__wall { animation: none !important; } }
`

export function AlignHorizontalJustifyEndIcon({ size = 24, animate, className, ...props }: AlignHorizontalJustifyEndIconProps) {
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
      className={`la-align-horizontal-justify-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-justify-end__hitter" width="6" height="14" x="2" y="5" rx="2" />
      <rect className="la-align-horizontal-justify-end__kicked" width="6" height="10" x="12" y="7" rx="2" />
      <path className="la-align-horizontal-justify-end__wall" d="M22 2v20" />
    </svg>
  )
}

export default AlignHorizontalJustifyEndIcon
