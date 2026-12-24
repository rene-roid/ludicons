import { type SVGProps, useId } from 'react'

export interface TombstoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Engraved: the inscription is wiped and the stone darkens from the ground up, the two lines are cut into it again in
// white, short one first, and the shade sinks back into the ground.
const css = `
.la-tombstone .la-tombstone__fx-ink, .la-tombstone .la-tombstone__fx-over { opacity: 0; }
.la-tombstone:hover .la-tombstone__shade, .la-tombstone.la-on .la-tombstone__shade { animation: la-tombstone-shade 1.05s both; }
.la-tombstone:hover .la-tombstone__fx-ink, .la-tombstone.la-on .la-tombstone__fx-ink, .la-tombstone:hover .la-tombstone__fx-over, .la-tombstone.la-on .la-tombstone__fx-over { animation: la-tombstone-ink 1.05s both; }
.la-tombstone:hover .la-tombstone__line-1, .la-tombstone.la-on .la-tombstone__line-1 { animation: la-tombstone-line-1 1.05s both; }
.la-tombstone:hover .la-tombstone__line-2, .la-tombstone.la-on .la-tombstone__line-2 { animation: la-tombstone-line-2 1.05s both; }
@keyframes la-tombstone-shade {
  0%, 5.71% { transform: translate(0px, 20px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.43%, 68.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19% { transform: translate(0px, 20px); animation-timing-function: steps(1, end); }
  96.29%, 100% { transform: none; }
}
@keyframes la-tombstone-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-tombstone-line-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  14.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  32.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.81%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-tombstone-line-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14.29% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  14.48% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  42.86% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-tombstone .la-tombstone__shade, .la-tombstone .la-tombstone__fx-ink, .la-tombstone .la-tombstone__line-1, .la-tombstone .la-tombstone__line-2, .la-tombstone .la-tombstone__fx-over { animation: none !important; } }
`

export function TombstoneIcon({ size = 24, animate, className, ...props }: TombstoneIconProps) {
  const id = `la-tombstone-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tombstone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-dark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-tombstone__fx-over">
            <path className="la-tombstone__shade" fill="#fff" stroke="none" d="M4 2h16v20H4z" />
          </g>
          <g stroke="#000">
            <path className="la-tombstone__line-1" pathLength={1} d="M11 10h2" />
            <path className="la-tombstone__line-2" pathLength={1} d="M9 14h6" />
          </g>
        </mask>
        <mask id={`${id}-light`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-tombstone__fx-over">
            <path className="la-tombstone__shade" fill="#000" stroke="none" d="M4 2h16v20H4z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-dark)`}>
        <path className="la-tombstone__fx-ink" fill="currentColor" stroke="none" d="M5 21V10a7 7 0 0 1 14 0v11z" />
      </g>
      <path d="M19 21V10a7 7 0 0 0-14 0v11" />
      <path d="M2 21h20" />
      <g mask={`url(#${id}-light)`}>
        <path className="la-tombstone__line-1" pathLength={1} d="M11 10h2" />
        <path className="la-tombstone__line-2" pathLength={1} d="M9 14h6" />
      </g>
    </svg>
  )
}

export default TombstoneIcon
