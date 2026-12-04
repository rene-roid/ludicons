import type { SVGProps } from 'react'

export interface AlignVerticalDistributeEndIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__a, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__a { animation: la-align-vertical-distribute-end-ride-a 1.1s ease-in-out both; }
.la-align-vertical-distribute-end:hover .la-align-vertical-distribute-end__b, .la-align-vertical-distribute-end.la-on .la-align-vertical-distribute-end__b { animation: la-align-vertical-distribute-end-ride-b 1.1s ease-in-out both; }
@keyframes la-align-vertical-distribute-end-ride-a {
  0% { transform: none; }
  25% { transform: translateX(-2.5px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  52%, 100% { transform: none; }
}
@keyframes la-align-vertical-distribute-end-ride-b {
  0% { transform: none; }
  35% { transform: none; }
  60% { transform: translateX(4px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-end .la-align-vertical-distribute-end__a, .la-align-vertical-distribute-end .la-align-vertical-distribute-end__b { animation: none !important; } }
`

export function AlignVerticalDistributeEndIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeEndIconProps) {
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
      className={`la-align-vertical-distribute-end${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-distribute-end__a" width="14" height="6" x="5" y="14" rx="2" />
      <rect className="la-align-vertical-distribute-end__b" width="10" height="6" x="7" y="4" rx="2" />
      <path d="M2 20h20" />
      <path d="M2 10h20" />
    </svg>
  )
}

export default AlignVerticalDistributeEndIcon
