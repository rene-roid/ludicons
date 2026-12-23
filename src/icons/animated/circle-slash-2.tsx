import { useId } from 'react'
import type { SVGProps } from 'react'

export interface CircleSlash2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing left: the slash pulls out, the ring fills up like a glass, then the slash strikes through it and the contents part
// along the cut and are wiped out to the rim, leaving it empty again.
const css = `
.la-circle-slash-2 .la-circle-slash-2__fx-ink { opacity: 0; }
.la-circle-slash-2 .la-circle-slash-2__fx-ink { transform-box: view-box; transform-origin: 12px 22px; }
.la-circle-slash-2:hover .la-circle-slash-2__slash, .la-circle-slash-2.la-on .la-circle-slash-2__slash { animation: la-circle-slash-2-strike 1.2s both; }
.la-circle-slash-2:hover .la-circle-slash-2__gutter, .la-circle-slash-2.la-on .la-circle-slash-2__gutter { animation: la-circle-slash-2-strike 1.2s both, la-circle-slash-2-wipe 1.2s both; }
.la-circle-slash-2:hover .la-circle-slash-2__fx-ink, .la-circle-slash-2.la-on .la-circle-slash-2__fx-ink { animation: la-circle-slash-2-ink-on 1.2s both, la-circle-slash-2-fill 1.2s both; }
@keyframes la-circle-slash-2-strike {
  0% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  50% { stroke-dasharray: 1.05 3; stroke-dashoffset: 1.05; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60%, 100% { stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-circle-slash-2-wipe {
  0%, 62% { stroke-width: 5.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84%, 100% { stroke-width: 24; }
}
@keyframes la-circle-slash-2-ink-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12% { opacity: 1; animation-timing-function: steps(1, end); }
  85% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-circle-slash-2-fill {
  0%, 12% { transform: scaleY(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-circle-slash-2 .la-circle-slash-2__slash, .la-circle-slash-2 .la-circle-slash-2__gutter, .la-circle-slash-2 .la-circle-slash-2__fx-ink { animation: none !important; } }
`

export function CircleSlash2Icon({ size = 24, animate, className, ...props }: CircleSlash2IconProps) {
  const id = `la-circle-slash-2-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-circle-slash-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-ring`}><circle cx="12" cy="12" r="10.5" /></clipPath>
        <mask id={`${id}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-circle-slash-2__gutter" pathLength={1} d="M22 2 2 22" stroke="#000" />
        </mask>
      </defs>
      <g mask={`url(#${id}-cut)`}>
        <g clipPath={`url(#${id}-ring)`}>
          <path className="la-circle-slash-2__fx-ink" d="M2 2h20v20H2z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
      <path className="la-circle-slash-2__slash" pathLength={1} d="M22 2 2 22" />
    </svg>
  )
}

export default CircleSlash2Icon
