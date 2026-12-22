import type { SVGProps } from 'react'

export interface CloudOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Offline (circle-off's heal and re-cut on the cloud): the slash pulls back up into its top-left end and the cloud
// heals whole behind it, each gap closing the moment the slash's tip has left it; the whole cloud holds a beat, back
// on, then the slash swipes back down across it, accelerating, and each cut opens again the moment the tip reaches
// it. The gaps are filled by arcs of the cloud's own two circles, shown with steps() at the times the eased tip passes
// the slash's crossings (t .19 and .84 along the slash).
const css = `
.la-cloud-off .la-cloud-off__fx-gap-tl, .la-cloud-off .la-cloud-off__fx-gap-br { opacity: 0; }
.la-cloud-off:hover .la-cloud-off__slash, .la-cloud-off.la-on .la-cloud-off__slash { animation: la-cloud-off-slash 1s both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-br, .la-cloud-off.la-on .la-cloud-off__fx-gap-br { animation: la-cloud-off-heal-br 1s steps(1, end) both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-tl, .la-cloud-off.la-on .la-cloud-off__fx-gap-tl { animation: la-cloud-off-heal-tl 1s steps(1, end) both; }
@keyframes la-cloud-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  20%, 50% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  64%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-off-heal-br {
  0% { opacity: 0; }
  11.6% { opacity: 1; }
  62.9%, 100% { opacity: 0; }
}
@keyframes la-cloud-off-heal-tl {
  0% { opacity: 0; }
  19.1% { opacity: 1; }
  56.9%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-off .la-cloud-off__slash, .la-cloud-off .la-cloud-off__fx-gap-br, .la-cloud-off .la-cloud-off__fx-gap-tl { animation: none !important; } }
`

export function CloudOffIcon({ size = 24, animate, className, ...props }: CloudOffIconProps) {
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
      className={`la-cloud-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057" />
      <path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78" />
      {/* the rest of the cloud, shown only while the slash is away: arcs of its own two circles */}
      <path className="la-cloud-off__fx-gap-tl" d="M5.79 5.78A7 7 0 0 1 10.94 5.274" />
      <path className="la-cloud-off__fx-gap-br" d="M21.722 16.057A4.5 4.5 0 0 1 18.796 18.81" />
      <path className="la-cloud-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CloudOffIcon
