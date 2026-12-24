import { type SVGProps } from 'react'

export interface MessageSquareDashedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From draft to message: two lines are written, and from the tail round the dashes of the outline join up, one gap
// after the other, into a finished bubble. It is held for a beat, then the lines run out and the gaps open again
// the same way round. Every gap has its own filler that grows out of the end of the dash before it.
const css = `
.la-message-square-dashed .la-message-square-dashed__fx-one, .la-message-square-dashed .la-message-square-dashed__fx-two, .la-message-square-dashed .la-message-square-dashed__fx-gap { opacity: 0; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-one, .la-message-square-dashed.la-on .la-message-square-dashed__fx-one { animation: la-message-square-dashed-one 0.79s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-two, .la-message-square-dashed.la-on .la-message-square-dashed__fx-two { animation: la-message-square-dashed-two 0.79s both; }
.la-message-square-dashed:hover .la-message-square-dashed__fx-gap, .la-message-square-dashed.la-on .la-message-square-dashed__fx-gap { animation: la-message-square-dashed-gap 0.79s both; }
@keyframes la-message-square-dashed-one {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  2.53% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  8.86% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  24.05% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.89% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.08% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  93.67% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  93.8%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-square-dashed-two {
  0% { opacity: 0; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  15.19% { opacity: 1; stroke-width: 0px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  21.52% { opacity: 1; stroke-width: 2px; stroke-dasharray: .01 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.18% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  75.95% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.14% { opacity: 1; stroke-width: 2px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: linear; }
  98.73% { opacity: 1; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  98.86%, 100% { opacity: 0; stroke-width: 0px; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; }
}
@keyframes la-message-square-dashed-gap {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  17.72% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  67.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.34% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  87.47%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.02; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-dashed .la-message-square-dashed__fx-one, .la-message-square-dashed .la-message-square-dashed__fx-two, .la-message-square-dashed .la-message-square-dashed__fx-gap { animation: none !important; } }
`

export function MessageSquareDashedIcon({ size = 24, animate, className, ...props }: MessageSquareDashedIconProps) {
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
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '0ms' }} pathLength={1} d="M2 16v-4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '24ms' }} pathLength={1} d="M2 10V6" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '48ms' }} pathLength={1} d="M4 3h4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '72ms' }} pathLength={1} d="M10 3h4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '96ms' }} pathLength={1} d="M16 3h4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '120ms' }} pathLength={1} d="M22 6v4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '144ms' }} pathLength={1} d="M22 12v4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '168ms' }} pathLength={1} d="M20 19h-4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '192ms' }} pathLength={1} d="M14 19h-4" />
      <path className="la-message-square-dashed__fx-gap" style={{ animationDelay: '216ms' }} pathLength={1} d="M8 19H6.828a2 2 0 0 0-1.414.586l-1.053 1.053" />
      <path className="la-message-square-dashed__fx-one" pathLength={1} d="M7 9h10" />
      <path className="la-message-square-dashed__fx-two" pathLength={1} d="M7 13h6" />
    </svg>
  )
}

export default MessageSquareDashedIcon
