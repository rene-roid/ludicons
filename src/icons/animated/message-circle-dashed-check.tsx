import { type SVGProps, useId } from 'react'

export interface MessageCircleDashedCheckIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the tick is flicked so hard that it runs on into the outline, up at the corner, and from there the line seals itself both
// ways round the draft; where the two ends meet, at the tail, ink wells up and fills it, white tick on solid. Then it drains
// back out through the tail and the outline breaks up into dashes again.
const css = `
.la-message-circle-dashed-check .la-message-circle-dashed-check__fx-streak, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-a, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-b, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-ink { opacity: 0; }
.la-message-circle-dashed-check .la-message-circle-dashed-check__fx-well { transform: scale(0); transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__jolt, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__jolt { animation: la-message-circle-dashed-check-jolt 1.3s both; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__tick, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__tick { animation: la-message-circle-dashed-check-tick 1.3s both; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-streak, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-streak { animation: la-message-circle-dashed-check-streak 1.3s both; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-a, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-a, .la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-b, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-b { animation: la-message-circle-dashed-check-a 1.3s both; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-ink, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-ink { animation: la-message-circle-dashed-check-ink 1.3s both; }
.la-message-circle-dashed-check:hover .la-message-circle-dashed-check__fx-well, .la-message-circle-dashed-check.la-on .la-message-circle-dashed-check__fx-well { animation: la-message-circle-dashed-check-well 1.3s both; }
@keyframes la-message-circle-dashed-check-jolt {
  0%, 37.62% { transform: none; animation-timing-function: steps(1, end); }
  37.69% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.23%, 100% { transform: none; }
}
@keyframes la-message-circle-dashed-check-tick {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.69%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-dashed-check-streak {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  16.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.85; animation-timing-function: linear; }
  20.38% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  26.62%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@keyframes la-message-circle-dashed-check-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  19.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.0; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  36.92%, 73.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.0; animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; }
}
@keyframes la-message-circle-dashed-check-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  36.92% { opacity: 1; animation-timing-function: steps(1, end); }
  76.92%, 100% { opacity: 0; }
}
@keyframes la-message-circle-dashed-check-well {
  0%, 36.92% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  49.23%, 64.62% { transform: scale(1); animation-timing-function: cubic-bezier(.4, 0, .7, .8); }
  76.15%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-dashed-check .la-message-circle-dashed-check__jolt, .la-message-circle-dashed-check .la-message-circle-dashed-check__tick, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-streak, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-a, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-b, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-ink, .la-message-circle-dashed-check .la-message-circle-dashed-check__fx-well { animation: none !important; } }
`

export function MessageCircleDashedCheckIcon({ size = 24, animate, className, ...props }: MessageCircleDashedCheckIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const dryId = `la-message-circle-dashed-check-dry-${uid}`
  const inkId = `la-message-circle-dashed-check-ink-${uid}`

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
      className={`la-message-circle-dashed-check${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={dryId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-message-circle-dashed-check__fx-well" cx="2.3" cy="21.7" r="27" fill="black" stroke="none" />
        </mask>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-message-circle-dashed-check__fx-well" cx="2.3" cy="21.7" r="27" fill="white" stroke="none" />
          <path d="m16 9-5.5 5.5L8 12" stroke="black" />
        </mask>
      </defs>
      <g className="la-message-circle-dashed-check__jolt">
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
        <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
        <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
        <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
        <path className="la-message-circle-dashed-check__fx-a" pathLength={1} d="M19.07 4.93A10 10 0 0 1 7.769 21.061a2 2 0 0 0-1.099-.092l-3.413.998" />
        <path className="la-message-circle-dashed-check__fx-b" pathLength={1} d="M19.07 4.93A10 10 0 0 0 2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168" />
        <g mask={`url(#${dryId})`}>
          <path className="la-message-circle-dashed-check__tick" pathLength={1} d="m16 9-5.5 5.5L8 12" />
        </g>
        <path className="la-message-circle-dashed-check__fx-streak" pathLength={1} d="M16 9 18.37 5.63" />
        <g mask={`url(#${inkId})`}>
          <path className="la-message-circle-dashed-check__fx-ink" fill="currentColor" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleDashedCheckIcon
