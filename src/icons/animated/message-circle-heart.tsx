import { useId, type SVGProps } from 'react'

export interface MessageCircleHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Liked: the heart is pressed like a button, springs up filled solid and beats once more, and the ink opens up
// from its middle until only the outline is left.
const css = `
.la-message-circle-heart .la-message-circle-heart__heart, .la-message-circle-heart .la-message-circle-heart__fx-ink, .la-message-circle-heart .la-message-circle-heart__hole { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-message-circle-heart .la-message-circle-heart__fx-ink, .la-message-circle-heart .la-message-circle-heart__hole { transform: scale(0); }
.la-message-circle-heart:hover .la-message-circle-heart__heart, .la-message-circle-heart.la-on .la-message-circle-heart__heart { animation: la-message-circle-heart-beat .9s both; }
.la-message-circle-heart:hover .la-message-circle-heart__fx-ink, .la-message-circle-heart.la-on .la-message-circle-heart__fx-ink { animation: la-message-circle-heart-fill .9s both; }
.la-message-circle-heart:hover .la-message-circle-heart__hole, .la-message-circle-heart.la-on .la-message-circle-heart__hole { animation: la-message-circle-heart-clear .9s both; }
@keyframes la-message-circle-heart-beat {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56%, 18.89% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.56% { transform: scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78%, 66.67% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-message-circle-heart-fill {
  0% { transform: scale(0); animation-timing-function: linear; }
  17.78% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.22% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: scale(0); }
}
@keyframes la-message-circle-heart-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.33% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-heart .la-message-circle-heart__heart, .la-message-circle-heart .la-message-circle-heart__fx-ink, .la-message-circle-heart .la-message-circle-heart__hole { animation: none !important; } }
`

export function MessageCircleHeartIcon({ size = 24, animate, className, ...props }: MessageCircleHeartIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-message-circle-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-message-circle-heart-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-message-circle-heart__hole" fill="#000" stroke="none" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        </mask>
      </defs>
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      <g className="la-message-circle-heart__heart">
        <path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        <g mask={`url(#la-message-circle-heart-ink-${uid})`}>
          <path className="la-message-circle-heart__fx-ink" fill="currentColor" stroke="none" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageCircleHeartIcon
