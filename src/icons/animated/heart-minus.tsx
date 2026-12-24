import { type SVGProps, useId } from 'react'

export interface HeartMinusIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A little less love: the heart is full to the brim and beats, lub-dub, until the minus reaches in and draws the
// love out of it, two pulls and it is empty.
const css = `
.la-heart-minus .la-heart-minus__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-minus .la-heart-minus__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-minus:hover .la-heart-minus__minus, .la-heart-minus.la-on .la-heart-minus__minus { animation: la-heart-minus-pull 1.2s both; }
.la-heart-minus:hover .la-heart-minus__fx-love, .la-heart-minus.la-on .la-heart-minus__fx-love { animation: la-heart-minus-love 1.2s both; }
.la-heart-minus:hover .la-heart-minus__heart, .la-heart-minus.la-on .la-heart-minus__heart { animation: la-heart-minus-beat 1.2s both; }
@keyframes la-heart-minus-pull {
  0% { transform: none; animation-timing-function: linear; }
  41.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.5% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.67% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.83% { transform: translate(-3px, 0px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; }
}
@keyframes la-heart-minus-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  1.67% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: linear; }
  50.83% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: translate(0px, 10.08px); opacity: 1; animation-timing-function: linear; }
  69.17% { transform: translate(0px, 10.08px); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.33%, 100% { transform: translate(6px, 21px); opacity: 1; }
}
@keyframes la-heart-minus-beat {
  14.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: scale(0.88); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.5% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: scale(0.9); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.5% { transform: scale(1.07); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55.83% { transform: none; }
  57.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.67% { transform: scale(0.95); animation-timing-function: linear; }
  75.83% { transform: scale(0.95); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80% { transform: scale(0.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-minus .la-heart-minus__minus, .la-heart-minus .la-heart-minus__fx-love, .la-heart-minus .la-heart-minus__heart { animation: none !important; } }
`

export function HeartMinusIcon({ size = 24, animate, className, ...props }: HeartMinusIconProps) {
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
      className={`la-heart-minus${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-minus-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <mask id={`la-heart-minus-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g stroke="#000" strokeWidth={5.2}>
            <path className="la-heart-minus__minus" d="M15 15h6" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-heart-minus-clear-${uid})`}>
        <g className="la-heart-minus__heart">
          <g clipPath={`url(#la-heart-minus-inside-${uid})`}>
            <path className="la-heart-minus__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
        </g>
      </g>
      <g className="la-heart-minus__heart">
        <path d="m14.876 18.99-1.368 1.323a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5a5.2 5.2 0 0 1-.244 1.572" />
      </g>
      <path className="la-heart-minus__minus" d="M15 15h6" />
    </svg>
  )
}

export default HeartMinusIcon
