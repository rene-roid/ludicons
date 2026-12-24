import { type SVGProps, useId } from 'react'

export interface MessageCircleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A draft gets sent: the text is typed while the bubble is still a sketch, then the outline seals itself all the way round, and the
// moment it closes the message turns to solid ink: sent. The ink clears and the outline breaks up into a new draft.
const css = `
.la-message-circle-dashed .la-message-circle-dashed__fx-l1, .la-message-circle-dashed .la-message-circle-dashed__fx-l2, .la-message-circle-dashed .la-message-circle-dashed__fx-seal, .la-message-circle-dashed .la-message-circle-dashed__fx-ink { opacity: 0; }
.la-message-circle-dashed:hover .la-message-circle-dashed__jolt, .la-message-circle-dashed.la-on .la-message-circle-dashed__jolt { animation: la-message-circle-dashed-jolt 1.25s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-l1, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-l1 { animation: la-message-circle-dashed-l1 1.25s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-l2, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-l2 { animation: la-message-circle-dashed-l2 1.25s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__text, .la-message-circle-dashed.la-on .la-message-circle-dashed__text { animation: la-message-circle-dashed-text 1.25s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-seal, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-seal { animation: la-message-circle-dashed-seal 1.25s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-ink, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-ink { animation: la-message-circle-dashed-ink 1.25s both; }
@keyframes la-message-circle-dashed-jolt {
  0%, 52.72% { transform: none; animation-timing-function: steps(1, end); }
  52.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.8%, 100% { transform: none; }
}
@keyframes la-message-circle-dashed-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(5, end); }
  17.6%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(1, end); }
  76.16%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; }
}
@keyframes la-message-circle-dashed-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(4, end); }
  28%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(1, end); }
  76.16%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; }
}
@keyframes la-message-circle-dashed-text {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52.8% { opacity: 0; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 1; }
}
@keyframes la-message-circle-dashed-seal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 74.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  93.68%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-message-circle-dashed-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-dashed .la-message-circle-dashed__jolt, .la-message-circle-dashed .la-message-circle-dashed__fx-l1, .la-message-circle-dashed .la-message-circle-dashed__fx-l2, .la-message-circle-dashed .la-message-circle-dashed__text, .la-message-circle-dashed .la-message-circle-dashed__fx-seal, .la-message-circle-dashed .la-message-circle-dashed__fx-ink { animation: none !important; } }
`

export function MessageCircleDashedIcon({ size = 24, animate, className, ...props }: MessageCircleDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const textId = `la-message-circle-dashed-text-${uid}`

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
      className={`la-message-circle-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={textId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M7 10h10M7 14h6" stroke="black" />
        </mask>
      </defs>
      <g className="la-message-circle-dashed__jolt">
        <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
        <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
        <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
        <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
        <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" />
        <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
        <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
        <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
        <path className="la-message-circle-dashed__fx-seal" pathLength={1} d="M7.769 21.061a2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168l1.065-3.29a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719" />
        <g className="la-message-circle-dashed__text">
          <path className="la-message-circle-dashed__fx-l1" pathLength={1} d="M7 10h10" />
          <path className="la-message-circle-dashed__fx-l2" pathLength={1} d="M7 14h6" />
        </g>
        <g mask={`url(#${textId})`}>
          <path className="la-message-circle-dashed__fx-ink" fill="currentColor" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleDashedIcon
