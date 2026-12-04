import type { SVGProps } from 'react'

export interface AlignCenterHorizontalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

const css = `
.la-align-center-horizontal:hover .la-align-center-horizontal__a, .la-align-center-horizontal.la-on .la-align-center-horizontal__a { animation: la-align-center-horizontal-bob-a .85s .08s ease-in-out both; }
.la-align-center-horizontal:hover .la-align-center-horizontal__b, .la-align-center-horizontal.la-on .la-align-center-horizontal__b { animation: la-align-center-horizontal-bob-b .85s ease-in-out both; }
@keyframes la-align-center-horizontal-bob-a {
  0%, 72%, 100% { transform: none; }
  24% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
}
@keyframes la-align-center-horizontal-bob-b {
  0%, 72%, 100% { transform: none; }
  24% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.2,.9,.3,1); }
}
@media (prefers-reduced-motion: reduce) { .la-align-center-horizontal .la-align-center-horizontal__a, .la-align-center-horizontal .la-align-center-horizontal__b { animation: none !important; } }
`

export function AlignCenterHorizontalIcon({ size = 24, animate, className, ...props }: AlignCenterHorizontalIconProps) {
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
      className={`la-align-center-horizontal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M2 12h20" />
      <g className="la-align-center-horizontal__a">
        <path d="M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" />
        <path d="M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
      </g>
      <g className="la-align-center-horizontal__b">
        <path d="M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" />
        <path d="M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1" />
      </g>
    </svg>
  )
}

export default AlignCenterHorizontalIcon
