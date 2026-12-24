import { type SVGProps, useId } from 'react'

export interface HeartCrackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heartbreak: the heart fills up with love and swells, then the crack tears right down to its point and the two
// halves come apart; the love runs out of them, they close up again slowly, empty, and the tear heals back up to the
// old crack. The halves are __fx stand-ins, each with its own side of the crack.
const css = `
.la-heart-crack .la-heart-crack__left, .la-heart-crack .la-heart-crack__right { transform-box: view-box; transform-origin: 12px 26px; }
.la-heart-crack .la-heart-crack__fx-half, .la-heart-crack .la-heart-crack__fx-shell { opacity: 0; }
.la-heart-crack .la-heart-crack__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-crack .la-heart-crack__fx-love { transform: translate(0px, 21px); opacity: 0; }
.la-heart-crack .la-heart-crack__fx-tear, .la-heart-crack .la-heart-crack__fx-heal { opacity: 0; }
.la-heart-crack:hover .la-heart-crack__left, .la-heart-crack.la-on .la-heart-crack__left { animation: la-heart-crack-break-left 1.25s both; }
.la-heart-crack:hover .la-heart-crack__right, .la-heart-crack.la-on .la-heart-crack__right { animation: la-heart-crack-break-right 1.25s both; }
.la-heart-crack:hover .la-heart-crack__fx-half, .la-heart-crack.la-on .la-heart-crack__fx-half { animation: la-heart-crack-half-show 1.25s both; }
.la-heart-crack:hover .la-heart-crack__fx-shell, .la-heart-crack.la-on .la-heart-crack__fx-shell { animation: la-heart-crack-half-show 1.25s both; }
.la-heart-crack:hover .la-heart-crack__real, .la-heart-crack.la-on .la-heart-crack__real { animation: la-heart-crack-real-hide 1.25s both; }
.la-heart-crack:hover .la-heart-crack__heart, .la-heart-crack.la-on .la-heart-crack__heart { animation: la-heart-crack-beat 1.25s both; }
.la-heart-crack:hover .la-heart-crack__fx-love, .la-heart-crack.la-on .la-heart-crack__fx-love { animation: la-heart-crack-love 1.25s both; }
.la-heart-crack:hover .la-heart-crack__fx-tear, .la-heart-crack.la-on .la-heart-crack__fx-tear { animation: la-heart-crack-tear 1.25s both; }
.la-heart-crack:hover .la-heart-crack__fx-heal, .la-heart-crack.la-on .la-heart-crack__fx-heal { animation: la-heart-crack-heal 1.25s both; }
@keyframes la-heart-crack-break-left {
  0%, 35.2% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  45% { transform: translate(-1px, -3.2px) rotate(-9deg) scale(.8); animation-timing-function: linear; }
  58% { transform: translate(-1px, -3.2px) rotate(-9deg) scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83%, 100% { transform: none; }
}
@keyframes la-heart-crack-break-right {
  0%, 35.2% { transform: none; animation-timing-function: cubic-bezier(.3, .4, .3, 1); }
  45% { transform: translate(1px, -3.2px) rotate(9deg) scale(.8); animation-timing-function: linear; }
  58% { transform: translate(1px, -3.2px) rotate(9deg) scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83%, 100% { transform: none; }
}
@keyframes la-heart-crack-half-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 0; }
}
@keyframes la-heart-crack-real-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35.2% { opacity: 0; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 1; }
}
@keyframes la-heart-crack-beat {
  0% { transform: none; animation-timing-function: linear; }
  16.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.4% { transform: scale(0.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.6% { transform: scale(1.05); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-heart-crack-love {
  0% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: linear; }
  1.6% { transform: translate(0px, 21px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.2% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: linear; }
  47.2% { transform: translate(6px, 0px); opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64%, 100% { transform: translate(0px, 21px); opacity: 1; }
}
@keyframes la-heart-crack-heal {
  0% { opacity: 0; stroke-dasharray: 5.2 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  83% { opacity: 1; stroke-dasharray: 5.2 20; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { opacity: 1; stroke-dasharray: 5.2 20; stroke-dashoffset: 5.2; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; stroke-dasharray: 5.2 20; stroke-dashoffset: 5.2; }
}
@keyframes la-heart-crack-tear {
  0% { opacity: 0; stroke-dasharray: 5.2 20; stroke-dashoffset: 5.3; animation-timing-function: steps(1, end); }
  27.2% { opacity: 1; stroke-dasharray: 5.2 20; stroke-dashoffset: 5.3; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34.4% { opacity: 1; stroke-dasharray: 5.2 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  35.2%, 100% { opacity: 0; stroke-dasharray: 5.2 20; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-crack .la-heart-crack__fx-heal, .la-heart-crack .la-heart-crack__left, .la-heart-crack .la-heart-crack__right, .la-heart-crack .la-heart-crack__fx-half, .la-heart-crack .la-heart-crack__fx-shell, .la-heart-crack .la-heart-crack__real, .la-heart-crack .la-heart-crack__heart, .la-heart-crack .la-heart-crack__fx-love, .la-heart-crack .la-heart-crack__fx-tear { animation: none !important; } }
`

export function HeartCrackIcon({ size = 24, animate, className, ...props }: HeartCrackIconProps) {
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
      className={`la-heart-crack${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-heart-crack-inside-${uid}`}>
          <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
        </clipPath>
        <clipPath id={`la-heart-crack-left-${uid}`}>
          <path d="M12.409 5.824a.6.6 0 0 1-.818-.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 1.5.66l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
        </clipPath>
        <clipPath id={`la-heart-crack-right-${uid}`}>
          <path d="M12.409 5.824A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-1.5.679l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
        </clipPath>
        <clipPath id={`la-heart-crack-level-${uid}`}>
          <path className="la-heart-crack__fx-love" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
        </clipPath>
        <mask id={`la-heart-crack-seam-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g clipPath={`url(#la-heart-crack-level-${uid})`} stroke="#000">
            <path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" />
            <path className="la-heart-crack__fx-tear" d="M12 15l.9 1.3-2 2 1.1 2.7" />
          </g>
        </mask>
      </defs>
      <g className="la-heart-crack__heart">
        <g className="la-heart-crack__real" mask={`url(#la-heart-crack-seam-${uid})`}>
          <g clipPath={`url(#la-heart-crack-inside-${uid})`}>
            <path className="la-heart-crack__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
          </g>
          <path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" />
          <path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z" />
        </g>
        <path className="la-heart-crack__fx-heal" d="M12 15l.9 1.3-2 2 1.1 2.7" />
        <g className="la-heart-crack__left">
          <g className="la-heart-crack__fx-half">
            <path className="la-heart-crack__fx-shell" d="M12.409 5.824a.6.6 0 0 1-.818-.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 1.5.66l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
            <g clipPath={`url(#la-heart-crack-left-${uid})`}>
              <path className="la-heart-crack__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
            </g>
          </g>
        </g>
        <g className="la-heart-crack__right">
          <g className="la-heart-crack__fx-half">
            <path className="la-heart-crack__fx-shell" d="M12.409 5.824A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-1.5.679l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
            <g clipPath={`url(#la-heart-crack-right-${uid})`}>
              <path className="la-heart-crack__fx-love" fill="currentColor" stroke="none" d="M-13 2.4q3-1.7 6 0t6 0 6 0 6 0 6 0 6 0 6 0v21h-42z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default HeartCrackIcon
