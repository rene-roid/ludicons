import type { SVGProps } from 'react'

export interface AlignVerticalDistributeStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-distribute-start:hover .la-align-vertical-distribute-start__a, .la-align-vertical-distribute-start.la-on .la-align-vertical-distribute-start__a { animation: la-align-vertical-distribute-start-wave-a .95s ease-in-out both; }
.la-align-vertical-distribute-start:hover .la-align-vertical-distribute-start__b, .la-align-vertical-distribute-start.la-on .la-align-vertical-distribute-start__b { animation: la-align-vertical-distribute-start-wave-b .95s .14s ease-in-out both; }
@keyframes la-align-vertical-distribute-start-wave-a {
  0%, 100% { transform: none; }
  18% { transform: translateX(-2.5px); }
  42% { transform: translateX(1.75px); }
  62% { transform: translateX(-0.75px); }
  80% { transform: translateX(0.25px); }
}
@keyframes la-align-vertical-distribute-start-wave-b {
  0%, 100% { transform: none; }
  18% { transform: translateX(-4px); }
  42% { transform: translateX(2.8px); }
  62% { transform: translateX(-1.2px); }
  80% { transform: translateX(0.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-start .la-align-vertical-distribute-start__a, .la-align-vertical-distribute-start .la-align-vertical-distribute-start__b { animation: none !important; } }
`

export function AlignVerticalDistributeStartIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeStartIconProps) {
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
      className={`la-align-vertical-distribute-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-vertical-distribute-start__a" width="14" height="6" x="5" y="14" rx="2" />
      <rect className="la-align-vertical-distribute-start__b" width="10" height="6" x="7" y="4" rx="2" />
      <path d="M2 14h20" />
      <path d="M2 4h20" />
    </svg>
  )
}

export default AlignVerticalDistributeStartIcon
