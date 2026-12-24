import { type SVGProps } from 'react'

export interface MessageSquareShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared: the arrow is drawn back into the middle of the bubble, shoots out through the open corner a little past its place, and
// glides home (same as screen-share).
const css = `
.la-message-square-share:hover .la-message-square-share__arrow, .la-message-square-share.la-on .la-message-square-share__arrow { animation: la-message-square-share-arrow 0.9s both; }
@keyframes la-message-square-share-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.89%, 33.33% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54.44%, 58.89% { transform: translate(.8px, -.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-share .la-message-square-share__arrow { animation: none !important; } }
`

export function MessageSquareShareIcon({ size = 24, animate, className, ...props }: MessageSquareShareIconProps) {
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
      className={`la-message-square-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4" />
      <g className="la-message-square-share__arrow">
        <path d="M16 3h6v6" />
        <path d="m16 9 6-6" />
      </g>
    </svg>
  )
}

export default MessageSquareShareIcon
