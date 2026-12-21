import type { SVGProps } from 'react'

export interface CloudExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Alert (the exclamation beat, as in circle-exclamation-point): the mark crouches toward its dot, leaps up
// stretched inside the cloud, hangs, and slams back down with a squash that knocks its dot down a hop; the dot comes
// back up as the mark recovers. The stem scales about its bottom end; the cloud holds still.
const css = `
.la-cloud-exclamation-point .la-cloud-exclamation-point__stem { transform-box: view-box; transform-origin: 12px 16px; }
.la-cloud-exclamation-point:hover .la-cloud-exclamation-point__stem, .la-cloud-exclamation-point.la-on .la-cloud-exclamation-point__stem { animation: la-cloud-exclamation-point-leap .9s both; }
.la-cloud-exclamation-point:hover .la-cloud-exclamation-point__dot, .la-cloud-exclamation-point.la-on .la-cloud-exclamation-point__dot { animation: la-cloud-exclamation-point-knock .9s both; }
@keyframes la-cloud-exclamation-point-leap {
  0% { transform: none; animation-timing-function: ease-in-out; }
  18% { transform: scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 38% { transform: translateY(-2.2px) scaleY(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  46% { transform: translateY(.6px) scaleY(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-cloud-exclamation-point-knock {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54% { transform: translateY(1.4px); animation-timing-function: ease-in-out; }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-exclamation-point .la-cloud-exclamation-point__stem, .la-cloud-exclamation-point .la-cloud-exclamation-point__dot { animation: none !important; } }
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
      <path className="la-cloud-exclamation-point__stem" d="M12 12v4" />
      <path className="la-cloud-exclamation-point__dot" d="M12 20h.01" />
      <path d="M8.128 16.949A7 7 0 1 1 15.71 8h1.79a1 1 0 0 1 0 9h-1.642" />
    </svg>
  )
}

export default CloudExclamationPointIcon
