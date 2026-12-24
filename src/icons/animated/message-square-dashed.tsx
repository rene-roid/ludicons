import { type SVGProps, useId } from 'react'

export interface MessageSquareDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A draft gets sent: the text is typed while the bubble is still a sketch, then the outline seals itself all the way round, and the
// moment it closes the message turns to solid ink: sent. The ink clears and the outline breaks up into a new draft.
const css = `
.la-message-square-dashed .la-message-square-dashed__fx-l1, .la-message-square-dashed .la-message-square-dashed__fx-l2, .la-message-square-dashed .la-message-square-dashed__fx-seal, .la-message-square-dashed .la-message-square-dashed__fx-ink { opacity: 0; }
.la-message-square-dashed:hover .la-message-square-dashed__jolt, .la-message-square-dashed.la-on .la-message-square-dashed__jolt { animation: la-message-square-dashed-jolt 1.25s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-l1, .la-message-square-dashed.la-on .la-message-square-dashed__fx-l1 { animation: la-message-square-dashed-l1 1.25s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-l2, .la-message-square-dashed.la-on .la-message-square-dashed__fx-l2 { animation: la-message-square-dashed-l2 1.25s both; }
.la-message-square-dashed:hover .la-message-square-dashed__text, .la-message-square-dashed.la-on .la-message-square-dashed__text { animation: la-message-square-dashed-text 1.25s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-seal, .la-message-square-dashed.la-on .la-message-square-dashed__fx-seal { animation: la-message-square-dashed-seal 1.25s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-ink, .la-message-square-dashed.la-on .la-message-square-dashed__fx-ink { animation: la-message-square-dashed-ink 1.25s both; }
@keyframes la-message-square-dashed-jolt {
  0%, 52.72% { transform: none; animation-timing-function: steps(1, end); }
  52.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64.8%, 100% { transform: none; }
}
@keyframes la-message-square-dashed-l1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(1, end); }
  4.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(5, end); }
  17.6%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(1, end); }
  76.16%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; }
}
@keyframes la-message-square-dashed-l2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(1, end); }
  18.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(4, end); }
  28%, 76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.08% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; animation-timing-function: steps(1, end); }
  76.16%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.82; }
}
@keyframes la-message-square-dashed-text {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  52.8% { opacity: 0; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 1; }
}
@keyframes la-message-square-dashed-seal {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52%, 74.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; animation-timing-function: steps(1, end); }
  93.68%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@keyframes la-message-square-dashed-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  52.8% { opacity: 1; animation-timing-function: steps(1, end); }
  73.6%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-dashed .la-message-square-dashed__jolt, .la-message-square-dashed .la-message-square-dashed__fx-l1, .la-message-square-dashed .la-message-square-dashed__fx-l2, .la-message-square-dashed .la-message-square-dashed__text, .la-message-square-dashed .la-message-square-dashed__fx-seal, .la-message-square-dashed .la-message-square-dashed__fx-ink { animation: none !important; } }
`

export function MessageSquareDashedIcon({ size = 24, animate, className, ...props }: MessageSquareDashedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const textId = `la-message-square-dashed-text-${uid}`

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
      className={`la-message-square-dashed${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={textId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path d="M7 9h10M7 13h6" stroke="black" />
        </mask>
      </defs>
      <g className="la-message-square-dashed__jolt">
        <path d="M14 3h2" />
        <path d="M16 19h-2" />
        <path d="M2 12v-2" />
        <path d="M2 16v5.286a.71.71 0 0 0 1.212.502l1.149-1.149" />
        <path d="M20 19a2 2 0 0 0 2-2v-1" />
        <path d="M22 10v2" />
        <path d="M22 6V5a2 2 0 0 0-2-2" />
        <path d="M4 3a2 2 0 0 0-2 2v1" />
        <path d="M8 19h2" />
        <path d="M8 3h2" />
        <path className="la-message-square-dashed__fx-seal" pathLength={1} d="M20 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />
        <g className="la-message-square-dashed__text">
          <path className="la-message-square-dashed__fx-l1" pathLength={1} d="M7 9h10" />
          <path className="la-message-square-dashed__fx-l2" pathLength={1} d="M7 13h6" />
        </g>
        <g mask={`url(#${textId})`}>
          <path className="la-message-square-dashed__fx-ink" fill="currentColor" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareDashedIcon
