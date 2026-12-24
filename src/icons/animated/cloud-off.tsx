import { type SVGProps, useId } from 'react'

export interface CloudOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Offline: the slash is pulled back, the cloud heals and fills up solid, connected again; then the slash strikes,
// cutting the ink in two, and the ink drains away from the cut on both sides.
const css = `
.la-cloud-off .la-cloud-off__fx-gap-br, .la-cloud-off .la-cloud-off__fx-gap-tl, .la-cloud-off .la-cloud-off__fx-ink, .la-cloud-off .la-cloud-off__fx-cut { opacity: 0; }
.la-cloud-off:hover .la-cloud-off__slash, .la-cloud-off.la-on .la-cloud-off__slash { animation: la-cloud-off-slash 1s both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-br, .la-cloud-off.la-on .la-cloud-off__fx-gap-br { animation: la-cloud-off-gap-br 1s both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-tl, .la-cloud-off.la-on .la-cloud-off__fx-gap-tl { animation: la-cloud-off-gap-tl 1s both; }
.la-cloud-off:hover .la-cloud-off__fx-ink, .la-cloud-off.la-on .la-cloud-off__fx-ink { animation: la-cloud-off-ink 1s both; }
.la-cloud-off:hover .la-cloud-off__fx-cut, .la-cloud-off.la-on .la-cloud-off__fx-cut { animation: la-cloud-off-cut 1s both; }
@keyframes la-cloud-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  17.2% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  59%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-off-gap-br {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  57%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-off-gap-tl {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  24% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  50%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-off-ink {
  0% { opacity: 0; transform: translateY(16px); animation-timing-function: steps(1, end); }
  15% { opacity: 1; transform: translateY(16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; transform: none; }
}
@keyframes la-cloud-off-cut {
  0% { opacity: 0; stroke-width: 5.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  46% { opacity: 1; stroke-width: 5.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  59%, 66% { opacity: 1; stroke-width: 5.4px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; stroke-width: 26px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  96.2%, 100% { opacity: 0; stroke-width: 26px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-off .la-cloud-off__slash, .la-cloud-off .la-cloud-off__fx-gap-br, .la-cloud-off .la-cloud-off__fx-gap-tl, .la-cloud-off .la-cloud-off__fx-ink, .la-cloud-off .la-cloud-off__fx-cut { animation: none !important; } }
`

export function CloudOffIcon({ size = 24, animate, className, ...props }: CloudOffIconProps) {
  const id = `la-cloud-off-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <clipPath id={`${id}-cloud`}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-cloud-off__fx-cut" pathLength={1} stroke="#000" d="m2 2 20 20" />
        </mask>
      </defs>
      <g mask={`url(#${id}-ink)`}>
        <g clipPath={`url(#${id}-cloud)`}>
          <path className="la-cloud-off__fx-ink" fill="currentColor" stroke="none" d="M0 4h24v16H0z" />
        </g>
      </g>
      <path className="la-cloud-off__fx-gap-tl" pathLength={1} d="M5.79 5.78A7 7 0 0 1 10.94 5.274" />
      <path className="la-cloud-off__fx-gap-br" pathLength={1} d="M21.722 16.057A4.5 4.5 0 0 1 18.796 18.81" />
      <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057" />
      <path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78" />
      <path className="la-cloud-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CloudOffIcon
