import type { SVGProps } from 'react'

export interface CloudExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Storm warning: the cloud pulls its exclamation mark up inside itself, sinking a little as it takes the weight, and
// holds it there; then it lets fly and the mark strikes down out of the cloud like a bolt, past its place, and the
// cloud kicks up with the shot; both ease back to rest. The mark moves as one rigid piece, stem and dot together.
const css = `
.la-cloud-exclamation-point:hover .la-cloud-exclamation-point__mark, .la-cloud-exclamation-point.la-on .la-cloud-exclamation-point__mark { animation: la-cloud-exclamation-point-strike 1s both; }
.la-cloud-exclamation-point:hover .la-cloud-exclamation-point__cloud, .la-cloud-exclamation-point.la-on .la-cloud-exclamation-point__cloud { animation: la-cloud-exclamation-point-kick 1s both; }
@keyframes la-cloud-exclamation-point-strike {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  32%, 42% { transform: translateY(-5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 60% { transform: translateY(1.6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-cloud-exclamation-point-kick {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  32%, 42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  53%, 58% { transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  88%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-exclamation-point .la-cloud-exclamation-point__mark, .la-cloud-exclamation-point .la-cloud-exclamation-point__cloud { animation: none !important; } }
`

export function CloudExclamationPointIcon({ size = 24, animate, className, ...props }: CloudExclamationPointIconProps) {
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
      className={`la-cloud-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cloud-exclamation-point__mark">
        <path d="M12 12v4" />
        <path d="M12 20h.01" />
      </g>
      <path className="la-cloud-exclamation-point__cloud" d="M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642" />
    </svg>
  )
}

export default CloudExclamationPointIcon
