import type { SVGProps } from 'react'

export interface AlignVerticalDistributeCenterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__a, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__a { animation: la-align-vertical-distribute-center-stroke-a .95s ease-in-out both; }
.la-align-vertical-distribute-center:hover .la-align-vertical-distribute-center__b, .la-align-vertical-distribute-center.la-on .la-align-vertical-distribute-center__b { animation: la-align-vertical-distribute-center-stroke-b .95s ease-in-out both; }
@keyframes la-align-vertical-distribute-center-stroke-a {
  0%, 100% { transform: none; }
  12% { transform: translateX(-2.5px); }
  30% { transform: translateX(2.5px); }
  48% { transform: translateX(-1.37px); }
  65% { transform: translateX(0.63px); }
  82% { transform: translateX(-0.2px); }
}
@keyframes la-align-vertical-distribute-center-stroke-b {
  0%, 100% { transform: none; }
  12% { transform: translateX(4px); }
  30% { transform: translateX(-4px); }
  48% { transform: translateX(2.2px); }
  65% { transform: translateX(-1px); }
  82% { transform: translateX(0.32px); }
}
@media (prefers-reduced-motion: reduce) { .la-align-vertical-distribute-center .la-align-vertical-distribute-center__a, .la-align-vertical-distribute-center .la-align-vertical-distribute-center__b { animation: none !important; } }
`

export function AlignVerticalDistributeCenterIcon({ size = 24, animate, className, ...props }: AlignVerticalDistributeCenterIconProps) {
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
      className={`la-align-vertical-distribute-center${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M22 17h-3" />
      <path d="M22 7h-5" />
      <path d="M5 17H2" />
      <path d="M7 7H2" />
      <rect className="la-align-vertical-distribute-center__a" x="5" y="14" width="14" height="6" rx="2" />
      <rect className="la-align-vertical-distribute-center__b" x="7" y="4" width="10" height="6" rx="2" />
    </svg>
  )
}

export default AlignVerticalDistributeCenterIcon
