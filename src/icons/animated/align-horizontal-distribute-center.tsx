import type { SVGProps } from 'react'

export interface AlignHorizontalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__a, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__a { animation: la-align-horizontal-distribute-center-stroke-a .95s ease-in-out both; }
.la-align-horizontal-distribute-center:hover .la-align-horizontal-distribute-center__b, .la-align-horizontal-distribute-center.la-on .la-align-horizontal-distribute-center__b { animation: la-align-horizontal-distribute-center-stroke-b .95s ease-in-out both; }
@keyframes la-align-horizontal-distribute-center-stroke-a {
  0%, 100% { transform: none; }
  12% { transform: translateY(-2.5px); }
  30% { transform: translateY(2.5px); }
  48% { transform: translateY(-1.37px); }
  65% { transform: translateY(0.63px); }
  82% { transform: translateY(-0.2px); }
}
@keyframes la-align-horizontal-distribute-center-stroke-b {
  0%, 100% { transform: none; }
  12% { transform: translateY(4px); }
  30% { transform: translateY(-4px); }
  48% { transform: translateY(2.2px); }
  65% { transform: translateY(-1px); }
  82% { transform: translateY(0.32px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__a, .la-align-horizontal-distribute-center .la-align-horizontal-distribute-center__b { animation: none !important; } }
`

export function AlignHorizontalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignHorizontalDistributeCenterIconProps) {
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
      className={`la-align-horizontal-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <rect className="la-align-horizontal-distribute-center__a" width="6" height="14" x="4" y="5" rx="2" />
      <rect className="la-align-horizontal-distribute-center__b" width="6" height="10" x="14" y="7" rx="2" />
      <path d="M17 22v-5" />
      <path d="M17 7V2" />
      <path d="M7 22v-3" />
      <path d="M7 5V2" />
    </svg>
  )
}

export default AlignHorizontalDistributeCenterIcon
