import type { SVGProps } from 'react'

export interface CloudCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The cog drives the cloud: the outline breaks up into the links of a chain, which runs round over the top as the cog makes one full
// turn, link by tooth, and closes up into one line again as it stops. Cog and chain share the same easing.
const css = `
.la-cloud-cog .la-cloud-cog__cog { transform-box: view-box; transform-origin: 12px 17px; }
.la-cloud-cog:hover .la-cloud-cog__cloud, .la-cloud-cog.la-on .la-cloud-cog__cloud { animation: la-cloud-cog-links 1.2s both, la-cloud-cog-run 1.2s both; }
.la-cloud-cog:hover .la-cloud-cog__cog, .la-cloud-cog.la-on .la-cloud-cog__cog { animation: la-cloud-cog-turn 1.2s both; }
@keyframes la-cloud-cog-links {
  0% { stroke-dasharray: 6.5 0; animation-timing-function: ease-out; }
  16%, 66% { stroke-dasharray: 2.3 4.2; animation-timing-function: ease-in-out; }
  88%, 100% { stroke-dasharray: 6.5 0; }
}
@keyframes la-cloud-cog-run {
  0% { stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90% { stroke-dashoffset: -26; animation-timing-function: steps(1, end); }
  90.1%, 100% { stroke-dashoffset: 0; }
}
@keyframes la-cloud-cog-turn {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  90.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-cog .la-cloud-cog__cloud, .la-cloud-cog .la-cloud-cog__cog { animation: none !important; } }
`

export function CloudCogIcon({ size = 24, animate, className, ...props }: CloudCogIconProps) {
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
      className={`la-cloud-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cloud-cog__cloud" d="M4.2 15.1a7 7 0 1 1 9.93-9.858A7 7 0 0 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2" />
      <g className="la-cloud-cog__cog">
        <path d="m10.852 19.772-.383.924" />
        <path d="m13.148 14.228.383-.923" />
        <path d="M13.148 19.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
        <path d="m13.53 20.696-.382-.924a3 3 0 1 1-2.296-5.544" />
        <path d="m14.772 15.852.923-.383" />
        <path d="m14.772 18.148.923.383" />
        <path d="m9.228 15.852-.923-.383" />
        <path d="m9.228 18.148-.923.383" />
      </g>
    </svg>
  )
}

export default CloudCogIcon
