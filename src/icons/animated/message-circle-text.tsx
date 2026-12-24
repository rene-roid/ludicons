import { type SVGProps, useId } from 'react'

export interface MessageCircleTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rewritten: the whole text is selected, the ink dropping line after line behind it, deleted at one stroke, and typed out again
// with the cursor running ahead of the words.
// The selection is the filled bubble with the lines cut out of it; the cursor moves in the same steps as the line it types.
const css = `
.la-message-circle-text .la-message-circle-text__fx-s1, .la-message-circle-text .la-message-circle-text__fx-s2, .la-message-circle-text .la-message-circle-text__fx-s3, .la-message-circle-text .la-message-circle-text__fx-cursor { opacity: 0; }
.la-message-circle-text:hover .la-message-circle-text__l1, .la-message-circle-text.la-on .la-message-circle-text__l1 { animation: la-message-circle-text-l1 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__l2, .la-message-circle-text.la-on .la-message-circle-text__l2 { animation: la-message-circle-text-l2 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__l3, .la-message-circle-text.la-on .la-message-circle-text__l3 { animation: la-message-circle-text-l3 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__fx-s1, .la-message-circle-text.la-on .la-message-circle-text__fx-s1 { animation: la-message-circle-text-s1 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__fx-s2, .la-message-circle-text.la-on .la-message-circle-text__fx-s2 { animation: la-message-circle-text-s2 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__fx-s3, .la-message-circle-text.la-on .la-message-circle-text__fx-s3 { animation: la-message-circle-text-s3 1.25s both; }
.la-message-circle-text:hover .la-message-circle-text__fx-cursor, .la-message-circle-text.la-on .la-message-circle-text__fx-cursor { animation: la-message-circle-text-cursor 1.25s both; }
@keyframes la-message-circle-text-l1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.86; animation-timing-function: steps(4, end); }
  47.2%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-text-l2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(1, end); }
  48.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.88; animation-timing-function: steps(5, end); }
  64.8%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-text-l3 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(1, end); }
  66.4% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: steps(3, end); }
  76%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-circle-text-s1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  29.6%, 100% { opacity: 0; }
}
@keyframes la-message-circle-text-s2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  29.6%, 100% { opacity: 0; }
}
@keyframes la-message-circle-text-s3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16% { opacity: 1; animation-timing-function: steps(1, end); }
  29.6%, 100% { opacity: 0; }
}
@keyframes la-message-circle-text-cursor {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  34.4% { opacity: 1; transform: translate(3.5px, 0); animation-timing-function: steps(4, end); }
  47.2% { opacity: 1; transform: translate(9.6px, 0); animation-timing-function: steps(1, end); }
  48.8% { opacity: 1; transform: translate(3.5px, 4px); animation-timing-function: steps(5, end); }
  64.8% { opacity: 1; transform: translate(11.4px, 4px); animation-timing-function: steps(1, end); }
  66.4% { opacity: 1; transform: translate(3.5px, 8px); animation-timing-function: steps(3, end); }
  76% { opacity: 1; transform: translate(7.6px, 8px); animation-timing-function: steps(1, end); }
  80.8% { opacity: 0; transform: translate(7.6px, 8px); animation-timing-function: steps(1, end); }
  85.6% { opacity: 1; transform: translate(7.6px, 8px); animation-timing-function: steps(1, end); }
  91.2%, 100% { opacity: 0; transform: translate(7.6px, 8px); }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-text .la-message-circle-text__l1, .la-message-circle-text .la-message-circle-text__l2, .la-message-circle-text .la-message-circle-text__l3, .la-message-circle-text .la-message-circle-text__fx-s1, .la-message-circle-text .la-message-circle-text__fx-s2, .la-message-circle-text .la-message-circle-text__fx-s3, .la-message-circle-text .la-message-circle-text__fx-cursor { animation: none !important; } }
`

export function MessageCircleTextIcon({ size = 24, animate, className, ...props }: MessageCircleTextIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const textId = `la-message-circle-text-text-${uid}`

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
      className={`la-message-circle-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={textId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="white" stroke="white" d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
          <path d="M8 8h7M8 12h9M8 16h5" stroke="black" />
        </mask>
      </defs>
      <path d="M3.086 17.509a2 2 0 0 0-.094-1.167 10 10 0 1 1 4.777 4.719 2 2 0 0 0-1.099-.092l-3.413.998a1 1 0 0 1-1.236-1.168z" />
      <path className="la-message-circle-text__l2" pathLength={1} d="M8 12h9" />
      <path className="la-message-circle-text__l3" pathLength={1} d="M8 16h5" />
      <path className="la-message-circle-text__l1" pathLength={1} d="M8 8h7" />
      <g mask={`url(#${textId})`} fill="currentColor" stroke="none">
        <path className="la-message-circle-text__fx-s1" d="M1 1h22v9.05H1z" />
        <path className="la-message-circle-text__fx-s2" d="M1 10h22v4.05H1z" />
        <path className="la-message-circle-text__fx-s3" d="M1 14h22v9H1z" />
      </g>
      <path className="la-message-circle-text__fx-cursor" d="M8 6.4v3.2" />
    </svg>
  )
}

export default MessageCircleTextIcon
