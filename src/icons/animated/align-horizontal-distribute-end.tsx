import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__a, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__a { animation: la-align-horizontal-distribute-end-ride-a 1.1s ease-in-out both; }
.la-align-horizontal-distribute-end:hover .la-align-horizontal-distribute-end__b, .la-align-horizontal-distribute-end.la-on .la-align-horizontal-distribute-end__b { animation: la-align-horizontal-distribute-end-ride-b 1.1s ease-in-out both; }
@keyframes la-align-horizontal-distribute-end-ride-a {
  0% { transform: none; }
  25% { transform: translateY(-2.5px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  52%, 100% { transform: none; }
}
@keyframes la-align-horizontal-distribute-end-ride-b {
  0% { transform: none; }
  35% { transform: none; }
  60% { transform: translateY(4px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__a, .la-align-horizontal-distribute-end .la-align-horizontal-distribute-end__b { animation: none !important; } }
`

export function AlignHorizontalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeEndIconProps) {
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
      className={`la-align-horizontal-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-end__a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-end__b" width="6" height="10" x="14" y="7" rx="2" />
      <path d="M10 2v20" />
      <path d="M20 2v20" />
    </svg>
  )
}

export default AlignHorizontalDistributeEndIcon
