import { type SVGProps } from 'react'

export interface PaperclipIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Bent into shape: the wire is unwound from its outer end down to its inner loop, and is bent again, bold,
// in two hard pulls, one for each loop that was undone; then it settles to its normal weight.
const css = `
.la-paperclip:hover .la-paperclip__wire, .la-paperclip.la-on .la-paperclip__wire { animation: la-paperclip-wire 0.85s both; }
@keyframes la-paperclip-wire {
  0% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  27% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.6; stroke-width: 2.6px; animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  46%, 49% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0.33; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.6, 0, .15, 1); }
  70%, 80% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.89%, 100% { stroke-dasharray: 1.05 2; stroke-dashoffset: 0; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-paperclip .la-paperclip__wire { animation: none !important; } }
`

export function PaperclipIcon({ size = 24, animate, className, ...props }: PaperclipIconProps) {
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
      className={`la-paperclip${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-paperclip__wire" pathLength={1} d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551" />
    </svg>
  )
}

export default PaperclipIcon
