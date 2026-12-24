import { useId, type SVGProps } from 'react'

export interface MessageSquareHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Liked: the heart is pressed like a button, springs up filled solid and beats once more, and the ink opens up
// from its middle until only the outline is left.
const css = `
.la-message-square-heart .la-message-square-heart__heart, .la-message-square-heart .la-message-square-heart__fx-ink, .la-message-square-heart .la-message-square-heart__hole { transform-box: view-box; transform-origin: 12px 11.2px; }
.la-message-square-heart .la-message-square-heart__fx-ink, .la-message-square-heart .la-message-square-heart__hole { transform: scale(0); }
.la-message-square-heart:hover .la-message-square-heart__heart, .la-message-square-heart.la-on .la-message-square-heart__heart { animation: la-message-square-heart-beat .9s both; }
.la-message-square-heart:hover .la-message-square-heart__fx-ink, .la-message-square-heart.la-on .la-message-square-heart__fx-ink { animation: la-message-square-heart-fill .9s both; }
.la-message-square-heart:hover .la-message-square-heart__hole, .la-message-square-heart.la-on .la-message-square-heart__hole { animation: la-message-square-heart-clear .9s both; }
@keyframes la-message-square-heart-beat {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56%, 18.89% { transform: scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.56% { transform: scale(1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78%, 66.67% { transform: scale(1.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-message-square-heart-fill {
  0% { transform: scale(0); animation-timing-function: linear; }
  17.78% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.22% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: scale(0); }
}
@keyframes la-message-square-heart-clear {
  0% { transform: scale(0); animation-timing-function: linear; }
  66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.33% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-heart .la-message-square-heart__heart, .la-message-square-heart .la-message-square-heart__fx-ink, .la-message-square-heart .la-message-square-heart__hole { animation: none !important; } }
`

export function MessageSquareHeartIcon({ size = 24, animate, className, ...props }: MessageSquareHeartIconProps) {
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
      className={`la-message-square-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-message-square-heart-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-message-square-heart__hole" fill="#000" stroke="none" d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
        </mask>
      </defs>
      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      <g className="la-message-square-heart__heart">
        <path d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
        <g mask={`url(#la-message-square-heart-ink-${uid})`}>
          <path className="la-message-square-heart__fx-ink" fill="currentColor" stroke="none" d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareHeartIcon
