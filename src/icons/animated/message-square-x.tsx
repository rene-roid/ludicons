import { type SVGProps, useId } from 'react'

export interface MessageSquareXIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Closed: a pointer comes up, clicks right on the X, and the bubble is sucked into it and gone, with click sparks round the pointer
// where it was; the pointer leaves and a new bubble pops up out of its tail.
// The pointer, drawn fatter in a mask, keeps a clear edge round it.
const css = `
.la-message-square-x .la-message-square-x__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-x .la-message-square-x__shut { transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-x .la-message-square-x__fx-pointer { opacity: 0; transform-box: view-box; transform-origin: 12.6px 11.6px; }
.la-message-square-x .la-message-square-x__fx-sparks { opacity: 0; }
.la-message-square-x:hover .la-message-square-x__bubble, .la-message-square-x.la-on .la-message-square-x__bubble { animation: la-message-square-x-bubble 1.2s both; }
.la-message-square-x:hover .la-message-square-x__shut, .la-message-square-x.la-on .la-message-square-x__shut { animation: la-message-square-x-shut 1.2s both; }
.la-message-square-x:hover .la-message-square-x__fx-pointer, .la-message-square-x.la-on .la-message-square-x__fx-pointer { animation: la-message-square-x-pointer 1.2s both; }
.la-message-square-x:hover .la-message-square-x__fx-sparks, .la-message-square-x.la-on .la-message-square-x__fx-sparks { animation: la-message-square-x-sparks 1.2s both; }
@keyframes la-message-square-x-bubble {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  37.5% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  85%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-square-x-shut {
  0%, 27.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  37.5% { transform: scale(.1); animation-timing-function: steps(1, end); }
  38.33%, 100% { transform: none; }
}
@keyframes la-message-square-x-pointer {
  0% { opacity: 0; transform: translate(6px, 6px) scale(0.3); animation-timing-function: steps(1, end); }
  1.67% { opacity: 1; transform: translate(6px, 6px) scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.5% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { opacity: 1; transform: translate(0px, 0px) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35%, 58.33% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.83% { opacity: 1; transform: translate(6px, 6px) scale(0.3); animation-timing-function: steps(1, end); }
  70.92%, 100% { opacity: 0; transform: translate(6px, 6px) scale(0.3); }
}
@keyframes la-message-square-x-sparks {
  0% { opacity: 0; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  36.67% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.58% { opacity: 1; stroke-dasharray: 0.5 3; stroke-dashoffset: -0.5; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.33% { opacity: 1; stroke-dasharray: .2 3; stroke-dashoffset: -.8; animation-timing-function: steps(1, end); }
  58.42%, 100% { opacity: 0; stroke-dasharray: .2 3; stroke-dashoffset: -.8; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-x .la-message-square-x__bubble, .la-message-square-x .la-message-square-x__shut, .la-message-square-x .la-message-square-x__fx-pointer, .la-message-square-x .la-message-square-x__fx-sparks { animation: none !important; } }
`

export function MessageSquareXIcon({ size = 24, animate, className, ...props }: MessageSquareXIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-message-square-x-halo-${uid}`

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
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-message-square-x__fx-pointer">
            <path transform="translate(10.4 9.4) scale(.55)" fill="black" stroke="black" strokeWidth={7.2} d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-message-square-x__shut">
          <g className="la-message-square-x__bubble">
            <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
            <path d="m14.5 8.5-5 5" />
            <path d="m9.5 8.5 5 5" />
          </g>
        </g>
      </g>
      <g className="la-message-square-x__fx-pointer">
        <path className="la-message-square-x__fx-pointer-body" transform="translate(10.4 9.4) scale(.55)" fill="currentColor" d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
      </g>
      <path className="la-message-square-x__fx-sparks" pathLength={1} d="M14.72 9.48 17.83 6.37" />
      <path className="la-message-square-x__fx-sparks" pathLength={1} d="M12.6 8.6 12.6 4.2" />
      <path className="la-message-square-x__fx-sparks" pathLength={1} d="M10.48 9.48 7.37 6.37" />
      <path className="la-message-square-x__fx-sparks" pathLength={1} d="M9.6 11.6 5.2 11.6" />
      <path className="la-message-square-x__fx-sparks" pathLength={1} d="M10.48 13.72 7.37 16.83" />
    </svg>
  )
}

export default MessageSquareXIcon
