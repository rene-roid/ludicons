import { type SVGProps, useId } from 'react'

export interface MessageSquareXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rejected: ink closes in from the outline until the message is one solid bubble, the X is struck across it in
// white with two strokes, one after the other, and the bubble opens up again from the middle.
const css = `
.la-message-square-x .la-message-square-x__hole { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-x .la-message-square-x__fx-ink, .la-message-square-x .la-message-square-x__fx-cut-1, .la-message-square-x .la-message-square-x__fx-cut-2 { opacity: 0; }
.la-message-square-x:hover .la-message-square-x__hole, .la-message-square-x.la-on .la-message-square-x__hole { animation: la-message-square-x-hole 1.05s both; }
.la-message-square-x:hover .la-message-square-x__fx-ink, .la-message-square-x.la-on .la-message-square-x__fx-ink { animation: la-message-square-x-ink 1.05s both; }
.la-message-square-x:hover .la-message-square-x__fx-cut-1, .la-message-square-x.la-on .la-message-square-x__fx-cut-1 { animation: la-message-square-x-cut-1 1.05s both; }
.la-message-square-x:hover .la-message-square-x__fx-cut-2, .la-message-square-x.la-on .la-message-square-x__fx-cut-2 { animation: la-message-square-x-cut-2 1.05s both; }
@keyframes la-message-square-x-hole {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .7, .7); }
  16.19% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.95%, 100% { transform: none; }
}
@keyframes la-message-square-x-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.05%, 100% { opacity: 0; }
}
@keyframes la-message-square-x-cut-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  24%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-message-square-x-cut-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  26% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  37%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-x .la-message-square-x__hole, .la-message-square-x .la-message-square-x__fx-ink, .la-message-square-x .la-message-square-x__fx-cut-1, .la-message-square-x .la-message-square-x__fx-cut-2 { animation: none !important; } }
`

export function MessageSquareXIcon({ size = 24, animate, className, ...props }: MessageSquareXIconProps) {
  const id = `la-message-square-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-square-x${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-message-square-x__fx-cut-1" pathLength={1} d="m14.5 8.5-5 5" />
            <path className="la-message-square-x__fx-cut-2" pathLength={1} d="m9.5 8.5 5 5" />
            <path className="la-message-square-x__hole" fill="#000" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
          </g>
        </mask>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path className="la-message-square-x__hole" fill="#fff" stroke="#fff" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        </mask>
      </defs>
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <g mask={`url(#${id}-bare)`}>
        <path d="m14.5 8.5-5 5" />
        <path d="m9.5 8.5 5 5" />
      </g>
      <g mask={`url(#${id}-ink)`}>
        <path className="la-message-square-x__fx-ink" fill="currentColor" stroke="none" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      </g>
    </svg>
  )
}

export default MessageSquareXIcon
