import type { SVGProps } from 'react'

export interface CloudCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Being adjusted (monitor-cog's crank): the cog turns in two hard clicks and each one jacks the cloud a notch higher and further
// over; it holds, then unwinds and lets the cloud back down.
const css = `
.la-cloud-cog .la-cloud-cog__cloud { transform-box: view-box; transform-origin: 12px 12px; }
.la-cloud-cog .la-cloud-cog__cog { transform-box: view-box; transform-origin: 12px 17px; }
.la-cloud-cog:hover .la-cloud-cog__cloud, .la-cloud-cog.la-on .la-cloud-cog__cloud { animation: la-cloud-cog-jack 1.2s both; }
.la-cloud-cog:hover .la-cloud-cog__cog, .la-cloud-cog.la-on .la-cloud-cog__cog { animation: la-cloud-cog-click 1.2s both; }
@keyframes la-cloud-cog-jack {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: translateY(-.8px) rotate(-3deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: translateY(-1.4px) rotate(-6deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-cloud-cog-click {
  0%, 2% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  18%, 27% { transform: rotate(67.5deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 54% { transform: rotate(135deg); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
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
