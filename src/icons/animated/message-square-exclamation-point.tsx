import { type SVGProps, useId } from 'react'

export interface MessageSquareExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Attention: ink closes in from the outline until the message is one solid bubble, the stem of the exclamation
// mark shoots down it in white and its dot lands under it, and after a beat the bubble opens up again from the
// middle.
const css = `
.la-message-square-exclamation-point .la-message-square-exclamation-point__hole { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-exclamation-point .la-message-square-exclamation-point__fx-ink, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-stem, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-dot { opacity: 0; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__hole, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__hole { animation: la-message-square-exclamation-point-hole 1.05s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-ink, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-ink { animation: la-message-square-exclamation-point-ink 1.05s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-stem, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-stem { animation: la-message-square-exclamation-point-stem 1.05s both; }
.la-message-square-exclamation-point:hover .la-message-square-exclamation-point__fx-dot, .la-message-square-exclamation-point.la-on .la-message-square-exclamation-point__fx-dot { animation: la-message-square-exclamation-point-dot 1.05s both; }
@keyframes la-message-square-exclamation-point-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-message-square-exclamation-point-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.05%, 100% { opacity: 0; }
}
@keyframes la-message-square-exclamation-point-stem {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.4px; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; stroke-width: 2.4px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  25% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; stroke-width: 2px; }
}
@keyframes la-message-square-exclamation-point-dot {
  0% { opacity: 0; transform: translateY(-3px); stroke-width: 0px; animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: translateY(-3px); stroke-width: 0px; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  34.5% { opacity: 1; transform: none; stroke-width: 2.8px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-exclamation-point .la-message-square-exclamation-point__hole, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-ink, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-stem, .la-message-square-exclamation-point .la-message-square-exclamation-point__fx-dot { animation: none !important; } }
`

export function MessageSquareExclamationPointIcon({ size = 24, animate, className, ...props }: MessageSquareExclamationPointIconProps) {
  const id = `la-message-square-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-square-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-message-square-exclamation-point__fx-stem" pathLength={1} d="M12 7v4" />
            <path className="la-message-square-exclamation-point__fx-dot" d="M12 15h.01" />
            <path className="la-message-square-exclamation-point__hole" fill="#000" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-message-square-exclamation-point__hole" fill="#fff" stroke="#fff" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </mask>
      </defs>
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="M12 7v4" />
        <path d="M12 15h.01" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-message-square-exclamation-point__fx-ink" fill="currentColor" stroke="none" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      </g>
    </svg>
  )
}

export default MessageSquareExclamationPointIcon
