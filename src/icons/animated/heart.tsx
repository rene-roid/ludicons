import { type SVGProps, useId } from 'react'

export interface HeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Liked: love rises in the heart until it is full to the brim and the heart beats, lub-dub; then the space opens
// again from the middle, a small heart that grows until the outline is all that is left.
const css = `
.la-heart .la-heart__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart .la-heart__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart .la-heart__fx-bloom { transform-box: view-box; transform-origin: 12px 12.6px; }
.la-heart .la-heart__fx-bloom { transform: scale(0); }
.la-heart:hover .la-heart__fx-love, .la-heart.la-on .la-heart__fx-love { animation: la-heart-love 1.1s both; }
.la-heart:hover .la-heart__heart, .la-heart.la-on .la-heart__heart { animation: la-heart-beat 1.1s both; }
.la-heart:hover .la-heart__fx-bloom, .la-heart.la-on .la-heart__fx-bloom { animation: la-heart-bloom 1.1s both; }
@keyframes la-heart-love {
  0%, 1.5% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27%, 97% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: translate(0px, 21px); opacity: 1; }
}
@keyframes la-heart-beat {
  0%, 25% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: scale(0.91); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  39% { transform: scale(1.06); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46% { transform: scale(0.93); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  54% { transform: scale(1.06); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-heart-bloom {
  0%, 56% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  95%, 97% { transform: none; animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-heart .la-heart__fx-love, .la-heart .la-heart__heart, .la-heart .la-heart__fx-bloom { animation: none !important; } }
`

export function HeartIcon({ size = 24, animate, className, ...props }: HeartIconProps) {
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
      className={`la-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-hearts-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="none">
            <path className="la-heart__fx-bloom" fill="#000" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
          </g>
        </mask>
      </defs>
      <g className="la-heart__heart">
        <g mask={`url(#la-heart-hearts-${uid})`}>
          <g clipPath={`url(#la-heart-inside-${uid})`}>
            <path className="la-heart__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
        </g>
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </g>
    </svg>
  )
}

export default HeartIcon
