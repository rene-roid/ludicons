import { useId } from 'react'
import type { SVGProps } from 'react'

export interface PlayOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Playback cut: the slash pulls out, the triangle heals and starts to fill up solid like a track running, as play
// does; two thirds of the way the slash strikes through it, cuts off the ink above it and jolts the sign, and what
// is left runs back to the start. The fill is clipped to the triangle, and to the side below the slash once that has
// struck.
const css = `
.la-play-off .la-play-off__fx-whole { opacity: 0; }
.la-play-off .la-play-off__fx-fill { opacity: 0; }
.la-play-off .la-play-off__fx-gap { opacity: 0; }
.la-play-off:hover .la-play-off__all, .la-play-off.la-on .la-play-off__all { animation: la-play-off-jolt 1.2s both; }
.la-play-off:hover .la-play-off__cut, .la-play-off.la-on .la-play-off__cut { animation: la-play-off-cut 1.2s both; }
.la-play-off:hover .la-play-off__fx-whole, .la-play-off.la-on .la-play-off__fx-whole { animation: la-play-off-whole 1.2s both; }
.la-play-off:hover .la-play-off__fx-gap, .la-play-off.la-on .la-play-off__fx-gap { animation: la-play-off-gap 1.2s both; }
.la-play-off:hover .la-play-off__fx-fill, .la-play-off.la-on .la-play-off__fx-fill { animation: la-play-off-fill 1.2s both; }
.la-play-off:hover .la-play-off__slash, .la-play-off.la-on .la-play-off__slash { animation: la-play-off-slash 1.2s both; }
@keyframes la-play-off-jolt {
  0%, 56% { transform: none; animation-timing-function: steps(1, end); }
  57%, 64% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-play-off-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 1; }
}
@keyframes la-play-off-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; }
}
@keyframes la-play-off-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 1; }
}
@keyframes la-play-off-fill {
  0%, 11.9% { opacity: 0; transform: translateX(-16.5px); animation-timing-function: steps(1, end); }
  12% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: cubic-bezier(.35, .1, .7, .8); }
  56%, 70% { opacity: 1; transform: translateX(-5px); animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  95% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; transform: translateX(-16.5px); }
}
@keyframes la-play-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  14%, 49.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  57%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-play-off .la-play-off__all, .la-play-off .la-play-off__cut, .la-play-off .la-play-off__fx-whole, .la-play-off .la-play-off__fx-gap, .la-play-off .la-play-off__fx-fill, .la-play-off .la-play-off__slash { animation: none !important; } }
`

export function PlayOffIcon({ size = 24, animate, className, ...props }: PlayOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-play-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-play-off-inside-${uid}`} clipPathUnits="userSpaceOnUse">
          <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
        </clipPath>
        <mask id={`la-play-off-gap-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-play-off__fx-gap" d="M0 0 24 24V0z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-play-off__all">
        <g mask={`url(#la-play-off-gap-${uid})`}>
          <g clipPath={`url(#la-play-off-inside-${uid})`}>
            <rect className="la-play-off__fx-fill" x="4" y="2" width="18" height="20" fill="currentColor" stroke="none" />
          </g>
        </g>
        <g className="la-play-off__cut">
          <path d="m10.215 4.56 9.79 5.71a2 2 0 0 1 .003 3.458l-.393.23" />
          <path d="m16.042 16.042-8.034 4.686A2 2 0 0 1 5 19V5" />
        </g>
        {/* the uncut triangle, shown only while the slash is away */}
        <path className="la-play-off__fx-whole" d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
        <path className="la-play-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PlayOffIcon
