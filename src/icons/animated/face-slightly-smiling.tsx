import type { SVGProps } from 'react'

export interface FaceSlightlySmilingIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Love at first sight: its eyes blink wide at you, then turn into two big solid hearts that go boom, boom, and its little
// smile drops open into a happy gasp. Then the hearts melt back into eyes and it keeps the smile.
const css = `
.la-face-slightly-smiling .la-face-slightly-smiling__eyes { transform-box: fill-box; transform-origin: center; }
.la-face-slightly-smiling .la-face-slightly-smiling__fx-love { opacity: 0; }
.la-face-slightly-smiling .la-face-slightly-smiling__fx-love-grin { transform-box: view-box; transform-origin: 12px 14px; }
.la-face-slightly-smiling .la-face-slightly-smiling__fx-love-heart { transform-box: view-box; transform-origin: 0px 0px; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__face, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__face { animation: la-face-slightly-smiling-face 1.2s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__eyes, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__eyes { animation: la-face-slightly-smiling-eyes 1.2s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__calm, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__calm { animation: la-face-slightly-smiling-calm 1.2s steps(1, end) both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__fx-love, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__fx-love { animation: la-face-slightly-smiling-fx-love 1.2s steps(1, end) both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__fx-love-heart, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__fx-love-heart { animation: la-face-slightly-smiling-fx-love-heart 1.2s both; }
.la-face-slightly-smiling:hover .la-face-slightly-smiling__fx-love-grin, .la-face-slightly-smiling.la-on .la-face-slightly-smiling__fx-love-grin { animation: la-face-slightly-smiling-fx-love-grin 1.2s both; }
@keyframes la-face-slightly-smiling-face {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.83% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translateY(-.6px); animation-timing-function: steps(1, end); }
  75% { transform: translateY(-.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.33%, 100% { transform: none; }
}
@keyframes la-face-slightly-smiling-eyes {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.33% { transform: scaleY(.1); animation-timing-function: steps(1, end); }
  13.33% { transform: scaleY(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83%, 100% { transform: none; }
}
@keyframes la-face-slightly-smiling-calm {
  0% { opacity: 1; }
  22.5% { opacity: 0; }
  81.67%, 100% { opacity: 1; }
}
@keyframes la-face-slightly-smiling-fx-love {
  0% { opacity: 0; }
  22.5% { opacity: 1; }
  81.67%, 100% { opacity: 0; }
}
@keyframes la-face-slightly-smiling-fx-love-heart {
  0% { transform: scale(.3); animation-timing-function: steps(1, end); }
  22.5% { transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.67% { transform: none; animation-timing-function: steps(1, end); }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.17% { transform: scale(1.08); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: scale(.78); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65% { transform: scale(1.08); animation-timing-function: steps(1, end); }
  71.67% { transform: scale(1.08); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67%, 100% { transform: scale(.3); }
}
@keyframes la-face-slightly-smiling-fx-love-grin {
  0% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  22.5% { transform: scaleY(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: none; animation-timing-function: steps(1, end); }
  71.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.67%, 100% { transform: scaleY(.35); }
}
@media (prefers-reduced-motion: reduce) { .la-face-slightly-smiling .la-face-slightly-smiling__face, .la-face-slightly-smiling .la-face-slightly-smiling__eyes, .la-face-slightly-smiling .la-face-slightly-smiling__calm, .la-face-slightly-smiling .la-face-slightly-smiling__fx-love, .la-face-slightly-smiling .la-face-slightly-smiling__fx-love-heart, .la-face-slightly-smiling .la-face-slightly-smiling__fx-love-grin { animation: none !important; } }
`

export function FaceSlightlySmilingIcon({ size = 24, animate, className, ...props }: FaceSlightlySmilingIconProps) {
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
      className={`la-face-slightly-smiling${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-face-slightly-smiling__face">
        <g className="la-face-slightly-smiling__calm">
          <path className="la-face-slightly-smiling__eyes" d="M15 10V9" />
          <path d="M16.472 15a6 6 0 0 1-8.943 0" />
          <path className="la-face-slightly-smiling__eyes" d="M9 10V9" />
        </g>
        <g className="la-face-slightly-smiling__fx-love" fill="currentColor" stroke="none">
          <g transform="translate(8 9)"><path className="la-face-slightly-smiling__fx-love-heart" d="M0 3.1C-3.9.7-3.6-2.4-1.7-2.4-.8-2.4-.3-1.9 0-1.3.3-1.9.8-2.4 1.7-2.4 3.6-2.4 3.9.7 0 3.1z" /></g>
          <g transform="translate(16 9)"><path className="la-face-slightly-smiling__fx-love-heart" d="M0 3.1C-3.9.7-3.6-2.4-1.7-2.4-.8-2.4-.3-1.9 0-1.3.3-1.9.8-2.4 1.7-2.4 3.6-2.4 3.9.7 0 3.1z" /></g>
          <path className="la-face-slightly-smiling__fx-love-grin" d="M7.4 14.2h9.2a.6.6 0 0 1 .6.7 5.3 5.3 0 0 1-10.4 0 .6.6 0 0 1 .6-.7z" />
        </g>
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceSlightlySmilingIcon
