import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeStartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__a, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__a { animation: la-align-horizontal-distribute-start-wave-a .95s ease-in-out both; }
.la-align-horizontal-distribute-start:hover .la-align-horizontal-distribute-start__b, .la-align-horizontal-distribute-start.la-on .la-align-horizontal-distribute-start__b { animation: la-align-horizontal-distribute-start-wave-b .95s .14s ease-in-out both; }
@keyframes la-align-horizontal-distribute-start-wave-a {
  0%, 100% { transform: none; }
  18% { transform: translateY(-2.5px); }
  42% { transform: translateY(1.75px); }
  62% { transform: translateY(-0.75px); }
  80% { transform: translateY(0.25px); }
}
@keyframes la-align-horizontal-distribute-start-wave-b {
  0%, 100% { transform: none; }
  18% { transform: translateY(-4px); }
  42% { transform: translateY(2.8px); }
  62% { transform: translateY(-1.2px); }
  80% { transform: translateY(0.4px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__a, .la-align-horizontal-distribute-start .la-align-horizontal-distribute-start__b { animation: none !important; } }
`

export function AlignHorizontalDistributeStartIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeStartIconProps) {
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
      className={`la-align-horizontal-distribute-start${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-start__a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-start__b" width="6" height="10" x="14" y="7" rx="2" />
      <path d="M4 2v20" />
      <path d="M14 2v20" />
    </svg>
  )
}

export default AlignHorizontalDistributeStartIcon
