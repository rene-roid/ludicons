import { type SVGProps, useId } from 'react'

export interface MessageSquareDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unread: the dot is pressed in and comes back solid, two lines of the message run out of it across the bubble and
// stay to be read, then run back in, and the dot opens again from the middle (as in monitor-dot).
const css = `
.la-message-square-dot .la-message-square-dot__dot, .la-message-square-dot .la-message-square-dot__fx-ink, .la-message-square-dot .la-message-square-dot__hole { transform-box: view-box; transform-origin: 19px 6px; }
.la-message-square-dot .la-message-square-dot__fx-ink, .la-message-square-dot .la-message-square-dot__fx-one, .la-message-square-dot .la-message-square-dot__fx-two { opacity: 0; }
.la-message-square-dot .la-message-square-dot__hole { transform: scale(0); }
.la-message-square-dot:hover .la-message-square-dot__dot, .la-message-square-dot.la-on .la-message-square-dot__dot { animation: la-message-square-dot-dot 0.98s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-ink, .la-message-square-dot.la-on .la-message-square-dot__fx-ink { animation: la-message-square-dot-ink 0.98s both; }
.la-message-square-dot:hover .la-message-square-dot__hole, .la-message-square-dot.la-on .la-message-square-dot__hole { animation: la-message-square-dot-hole 0.98s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-one, .la-message-square-dot.la-on .la-message-square-dot__fx-one { animation: la-message-square-dot-one 0.98s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-two, .la-message-square-dot.la-on .la-message-square-dot__fx-two { animation: la-message-square-dot-two 0.98s both; }
@keyframes la-message-square-dot-dot {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.27% { transform: scale(.45); animation-timing-function: linear; }
  16.33% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  30.61%, 100% { transform: none; }
}
@keyframes la-message-square-dot-ink {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  7.14% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.33% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  97.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-message-square-dot-hole {
  0% { transform: scale(0); animation-timing-function: linear; }
  78.57% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.96% { transform: none; animation-timing-function: steps(1, end); }
  98.06%, 100% { transform: scale(0); }
}
@keyframes la-message-square-dot-one {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  22.45% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  65.31% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.63% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  81.73%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@keyframes la-message-square-dot-two {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  29.59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  50% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  70.41% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.76% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  87.86%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-dot .la-message-square-dot__dot, .la-message-square-dot .la-message-square-dot__fx-ink, .la-message-square-dot .la-message-square-dot__hole, .la-message-square-dot .la-message-square-dot__fx-one, .la-message-square-dot .la-message-square-dot__fx-two { animation: none !important; } }
`

export function MessageSquareDotIcon({ size = 24, animate, className, ...props }: MessageSquareDotIconProps) {
  const id = `la-message-square-dot-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-message-square-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" >
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-message-square-dot__hole" cx="19" cy="6" r="3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7" />
      <path className="la-message-square-dot__fx-one" pathLength={1} d="M12 9H7" />
      <path className="la-message-square-dot__fx-two" pathLength={1} d="M17 13H7" />
      <g className="la-message-square-dot__dot">
        <circle cx="19" cy="6" r="3" />
        <g mask={`url(#${id}-ink)`}>
          <circle className="la-message-square-dot__fx-ink" cx="19" cy="6" r="3" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareDotIcon
