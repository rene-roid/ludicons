import type { SVGProps } from 'react'

export interface AlignCenterVerticalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-center-vertical:hover .la-align-center-vertical__a, .la-align-center-vertical.la-on .la-align-center-vertical__a { animation: la-align-center-vertical-bob-a .85s .08s ease-in-out both; }
.la-align-center-vertical:hover .la-align-center-vertical__b, .la-align-center-vertical.la-on .la-align-center-vertical__b { animation: la-align-center-vertical-bob-b .85s ease-in-out both; }
@keyframes la-align-center-vertical-bob-a {
  0%, 72%, 100% { transform: none; }
  24% { transform: translateX(1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
}
@keyframes la-align-center-vertical-bob-b {
  0%, 72%, 100% { transform: none; }
  24% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
}
@media (prefers-reduced-motion: reduce) { .la-align-center-vertical .la-align-center-vertical__a, .la-align-center-vertical .la-align-center-vertical__b { animation: none !important; } }
`

export function AlignCenterVerticalIcon({ size = 24, animate, className, ...props }: AlignCenterVerticalIconProps) {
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
      className={`la-align-center-vertical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 2v20" />
      <g className="la-align-center-vertical__a">
        <path d="M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4" />
        <path d="M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" />
      </g>
      <g className="la-align-center-vertical__b">
        <path d="M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" />
        <path d="M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
      </g>
    </svg>
  )
}

export default AlignCenterVerticalIcon
