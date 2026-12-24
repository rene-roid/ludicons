import { type SVGProps } from 'react'

export interface VoicemailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The message plays: the left reel fills with tape, which runs along the line onto the right one as a bold stretch,
// winds up there and empties again.
const css = `
.la-voicemail .la-voicemail__fx-spool-a { transform-box: view-box; transform-origin: 6px 12px; }
.la-voicemail .la-voicemail__fx-spool-b { transform-box: view-box; transform-origin: 18px 12px; }
.la-voicemail .la-voicemail__fx-spool-a, .la-voicemail .la-voicemail__fx-tape, .la-voicemail .la-voicemail__fx-spool-b { opacity: 0; }
.la-voicemail:hover .la-voicemail__fx-spool-a, .la-voicemail.la-on .la-voicemail__fx-spool-a { animation: la-voicemail-fx-spool-a 1s both; }
.la-voicemail:hover .la-voicemail__fx-tape, .la-voicemail.la-on .la-voicemail__fx-tape { animation: la-voicemail-fx-tape 1s both; }
.la-voicemail:hover .la-voicemail__fx-spool-b, .la-voicemail.la-on .la-voicemail__fx-spool-b { animation: la-voicemail-fx-spool-b 1s both; }
@keyframes la-voicemail-fx-spool-a {
  0% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23%, 28% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  60%, 100% { opacity: 1; transform: scale(0); }
}
@keyframes la-voicemail-fx-tape {
  0% { opacity: 0; stroke-dasharray: .5 3; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: .5 3; stroke-dashoffset: .49; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { opacity: 1; stroke-dasharray: .5 3; stroke-dashoffset: -1.02; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; stroke-dasharray: .5 3; stroke-dashoffset: -1.02; }
}
@keyframes la-voicemail-fx-spool-b {
  0%, 33% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63%, 69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-voicemail .la-voicemail__fx-spool-a, .la-voicemail .la-voicemail__fx-tape, .la-voicemail .la-voicemail__fx-spool-b { animation: none !important; } }
`

export function VoicemailIcon({ size = 24, animate, className, ...props }: VoicemailIconProps) {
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
      className={`la-voicemail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle cx="6" cy="12" r="4" />
      <circle cx="18" cy="12" r="4" />
      <line x1="6" x2="18" y1="16" y2="16" />
      <circle className="la-voicemail__fx-spool-a" cx="6" cy="12" r="3.2" fill="currentColor" stroke="none" />
      <circle className="la-voicemail__fx-spool-b" cx="18" cy="12" r="3.2" fill="currentColor" stroke="none" />
      <path className="la-voicemail__fx-tape" pathLength={1} strokeWidth={3.6} d="M6 16h12" />
    </svg>
  )
}

export default VoicemailIcon
