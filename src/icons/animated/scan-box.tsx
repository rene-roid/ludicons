import { type SVGProps, useId } from 'react'

export interface ScanBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the brackets spread and a scanner line runs down the box, which turns solid behind it with its edges in white; the brackets snap
// in: read. Then the ink runs out at the bottom and they open again.
const css = `
.la-scan-box .la-scan-box__fx-laser, .la-scan-box .la-scan-box__fx-ink { opacity: 0; }
.la-scan-box .la-scan-box__tl { --x: -1; --y: -1; }
.la-scan-box .la-scan-box__tr { --x: 1; --y: -1; }
.la-scan-box .la-scan-box__br { --x: 1; --y: 1; }
.la-scan-box .la-scan-box__bl { --x: -1; --y: 1; }
.la-scan-box:hover .la-scan-box__corner, .la-scan-box.la-on .la-scan-box__corner { animation: la-scan-box-corner 1s both; }
.la-scan-box:hover .la-scan-box__fx-laser, .la-scan-box.la-on .la-scan-box__fx-laser { animation: la-scan-box-laser 1s both; }
.la-scan-box:hover .la-scan-box__fx-ink, .la-scan-box.la-on .la-scan-box__fx-ink { animation: la-scan-box-ink 1s both; }
.la-scan-box:hover .la-scan-box__lid, .la-scan-box.la-on .la-scan-box__lid { animation: la-scan-box-lid 1s both; }
.la-scan-box:hover .la-scan-box__stem, .la-scan-box.la-on .la-scan-box__stem { animation: la-scan-box-stem 1s both; }
@keyframes la-scan-box-corner {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 56% { transform: translate(calc(var(--x) * 1.1px), calc(var(--y) * 1.1px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62%, 68% { transform: translate(calc(var(--x) * -1.6px), calc(var(--y) * -1.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-scan-box-laser {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50% { opacity: 1; transform: translateY(7px); animation-timing-function: steps(1, end); }
  50.5%, 100% { opacity: 0; transform: translateY(7px); }
}
@keyframes la-scan-box-ink {
  0% { opacity: 0; transform: translateY(-14px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(-14px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  50%, 68% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  92.5%, 100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-scan-box-lid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  26% { opacity: 0; animation-timing-function: steps(1, end); }
  77%, 100% { opacity: 1; }
}
@keyframes la-scan-box-stem {
  0%, 30% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  41% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  41.2% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-box .la-scan-box__corner, .la-scan-box .la-scan-box__fx-laser, .la-scan-box .la-scan-box__fx-ink, .la-scan-box .la-scan-box__lid, .la-scan-box .la-scan-box__stem { animation: none !important; } }
`

export function ScanBoxIcon({ size = 24, animate, className, ...props }: ScanBoxIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const hullId = `la-scan-box-hull-${uid}`
  const edgesId = `la-scan-box-edges-${uid}`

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
      className={`la-scan-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={hullId}>
          <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
        </clipPath>
        <mask id={edgesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.6} d="M12 12v4M8.6 10.03 12 12l3.4-1.97" />
        </mask>
      </defs>
      <path className="la-scan-box__corner la-scan-box__tl" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-scan-box__corner la-scan-box__tr" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-scan-box__corner la-scan-box__br" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-scan-box__corner la-scan-box__bl" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <path className="la-scan-box__stem" pathLength={1} d="M12 12v5.5" />
      <path className="la-scan-box__lid" d="M7.264 9.252 12 12l4.737-2.748" />
      <path d="M7.995 8.514A2 2 0 0 0 7 10.244v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 17 13.76v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
      <g clipPath={`url(#${hullId})`}>
        <g mask={`url(#${edgesId})`}>
          <path className="la-scan-box__fx-ink" fill="currentColor" stroke="none" d="M5 5h14v14H5z" />
        </g>
      </g>
      <path className="la-scan-box__fx-laser" d="M5 12h14" />
    </svg>
  )
}

export default ScanBoxIcon
