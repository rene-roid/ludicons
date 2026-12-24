import { type SVGProps } from 'react'

export interface MessageCircleDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From draft to message: two lines are written, and from the tail round the dashes of the outline join up, one gap
// after the other, into a finished bubble. It is held for a beat, then the lines run out and the gaps open again
// the same way round. Every gap has its own filler that grows out of the end of the dash before it.
const css = `
.la-message-circle-dashed .la-message-circle-dashed__fx-one, .la-message-circle-dashed .la-message-circle-dashed__fx-two, .la-message-circle-dashed .la-message-circle-dashed__fx-gap { opacity: 0; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-one, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-one { animation: la-message-circle-dashed-one 0.79s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-two, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-two { animation: la-message-circle-dashed-two 0.79s both; }
.la-message-circle-dashed:hover .la-message-circle-dashed__fx-gap, .la-message-circle-dashed.la-on .la-message-circle-dashed__fx-gap { animation: la-message-circle-dashed-gap 0.79s both; }
@keyframes la-message-circle-dashed-one {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.53% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  8.86% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.05% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.89% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.08% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  93.67% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  93.8%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-circle-dashed-two {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.19% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  21.52% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.18% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.95% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.14% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  98.73% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  98.86%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-circle-dashed-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  17.72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.34% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  87.47%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-dashed .la-message-circle-dashed__fx-one, .la-message-circle-dashed .la-message-circle-dashed__fx-two, .la-message-circle-dashed .la-message-circle-dashed__fx-gap { animation: none !important; } }
`

export function MessageCircleDashedIcon({ size = 24, animate, className, ...props }: MessageCircleDashedIconProps) {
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
      <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
      <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
      <path d="M17.609 3.72a10 10 0 0 1 2.69 2.7" />
      <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
      <path d="M20.28 17.61a10 10 0 0 1-2.7 2.69" />
      <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
      <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
      <path d="m6.163 21.117-2.906.85a1 1 0 0 1-1.236-1.169l.965-2.98" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '0ms' }} pathLength={1} d="M2.986 17.818 3.086 17.509a2 2 0 0 0-.094-1.167A10 10 0 0 1 2.182 13.9" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '30ms' }} pathLength={1} d="M2.182 10.1A10 10 0 0 1 3.721 6.391" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '60ms' }} pathLength={1} d="M6.421 3.701A10 10 0 0 1 10.1 2.182" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '90ms' }} pathLength={1} d="M13.9 2.182a10 10 0 0 1 3.709 1.538" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '120ms' }} pathLength={1} d="M20.299 6.42a10 10 0 0 1 1.519 3.68" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '150ms' }} pathLength={1} d="M21.818 13.9a10 10 0 0 1-1.538 3.71" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '180ms' }} pathLength={1} d="M17.58 20.3a10 10 0 0 1-3.68 1.518" />
      <path className="la-message-circle-dashed__fx-gap" style={{ animationDelay: '210ms' }} pathLength={1} d="M10.1 21.818a10 10 0 0 1-2.331-.757 2 2 0 0 0-1.099-.092l-.507.148" />
      <path className="la-message-circle-dashed__fx-one" pathLength={1} d="M7.5 10h9" />
      <path className="la-message-circle-dashed__fx-two" pathLength={1} d="M7.5 14h5" />
    </svg>
  )
}

export default MessageCircleDashedIcon
