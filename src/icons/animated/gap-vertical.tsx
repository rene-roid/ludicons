import type { SVGProps } from 'react'

export interface GapVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The two boxes slam together until they share one wall (gap: 0), then the gap forces them apart again and its dashed line shows between them.
const css = `
.la-gap-vertical:hover .la-gap-vertical__a, .la-gap-vertical.la-on .la-gap-vertical__a { animation: la-gap-vertical-a 1s linear both; }
.la-gap-vertical:hover .la-gap-vertical__b, .la-gap-vertical.la-on .la-gap-vertical__b { animation: la-gap-vertical-b 1s linear both; }
@keyframes la-gap-vertical-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  16% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32% { transform: translateY(1.4px); animation-timing-function: steps(1, end); }
  33%, 54% { transform: translateY(4px); animation-timing-function: steps(1, end); }
  55% { transform: translateY(1.4px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 78% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@keyframes la-gap-vertical-b {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.55,1); }
  16% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  32% { transform: translateY(-1.4px); animation-timing-function: steps(1, end); }
  33%, 54% { transform: translateY(-4px); animation-timing-function: steps(1, end); }
  55% { transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  70%, 78% { transform: translateY(1px); animation-timing-function: cubic-bezier(.45,0,.55,1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-gap-vertical .la-gap-vertical__a, .la-gap-vertical .la-gap-vertical__b { animation: none !important; } }
`

export function GapVerticalIcon({ size = 24, animate, className, ...props }: GapVerticalIconProps) {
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
      className={`la-gap-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 12h2" />
      <path d="M8 12h2" />
      <path d="M14 12h2" />
      <path d="M20 12h2" />
      <path className="la-gap-vertical__b" d="M3 21v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" />
      <path className="la-gap-vertical__a" d="M3 3v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3" />
    </svg>
  )
}

export default GapVerticalIcon
