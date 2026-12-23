import type { SVGProps } from 'react'

export interface GapHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two boxes slam together until they share one wall (gap: 0), then the gap forces them apart again and its dashed line shows between them.
const css = `
.la-gap-horizontal:hover .la-gap-horizontal__a, .la-gap-horizontal.la-on .la-gap-horizontal__a { animation: la-gap-horizontal-a 1s linear both; }
.la-gap-horizontal:hover .la-gap-horizontal__b, .la-gap-horizontal.la-on .la-gap-horizontal__b { animation: la-gap-horizontal-b 1s linear both; }
@keyframes la-gap-horizontal-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  16% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32% { transform: translateX(1.4px); animation-timing-function: steps(1, end); }
  33%, 54% { transform: translateX(4px); animation-timing-function: steps(1, end); }
  55% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 78% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@keyframes la-gap-horizontal-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  16% { transform: translateX(1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32% { transform: translateX(-1.4px); animation-timing-function: steps(1, end); }
  33%, 54% { transform: translateX(-4px); animation-timing-function: steps(1, end); }
  55% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 78% { transform: translateX(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gap-horizontal .la-gap-horizontal__a, .la-gap-horizontal .la-gap-horizontal__b { animation: none !important; } }
`

export function GapHorizontalIcon({ size = 24, animate, className, ...props }: GapHorizontalIconProps) {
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
      className={`la-gap-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v2" />
      <path d="M12 8v2" />
      <path d="M12 14v2" />
      <path d="M12 20v2" />
      <path className="la-gap-horizontal__b" d="M21 3h-3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3" />
      <path className="la-gap-horizontal__a" d="M3 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H3" />
    </svg>
  )
}

export default GapHorizontalIcon
