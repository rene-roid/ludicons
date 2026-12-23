import type { SVGProps } from 'react'

export interface HeartCrackIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Heartbreak: the heart clenches, the crack runs right down to its point and the two halves break apart, held open for
// a moment, then they are pressed back together with a squeeze. The halves are __fx stand-ins, each with its own side of the crack.
const css = `
.la-heart-crack .la-heart-crack__heart { transform-box: view-box; transform-origin: 12px 12.5px; }
.la-heart-crack .la-heart-crack__left, .la-heart-crack .la-heart-crack__right { transform-box: view-box; transform-origin: 12px 26px; }
.la-heart-crack .la-heart-crack__fx-left, .la-heart-crack .la-heart-crack__fx-right { opacity: 0; }
.la-heart-crack:hover .la-heart-crack__heart, .la-heart-crack.la-on .la-heart-crack__heart { animation: la-heart-crack-clench 1.1s both; }
.la-heart-crack:hover .la-heart-crack__real, .la-heart-crack.la-on .la-heart-crack__real { animation: la-heart-crack-hide 1.1s steps(1, end) both; }
.la-heart-crack:hover .la-heart-crack__left, .la-heart-crack.la-on .la-heart-crack__left { animation: la-heart-crack-break-left 1.1s both; }
.la-heart-crack:hover .la-heart-crack__right, .la-heart-crack.la-on .la-heart-crack__right { animation: la-heart-crack-break-right 1.1s both; }
.la-heart-crack:hover .la-heart-crack__fx-left, .la-heart-crack.la-on .la-heart-crack__fx-left { animation: la-heart-crack-show 1.1s steps(1, end) both; }
.la-heart-crack:hover .la-heart-crack__fx-right, .la-heart-crack.la-on .la-heart-crack__fx-right { animation: la-heart-crack-show 1.1s steps(1, end) both; }
@keyframes la-heart-crack-clench {
  0% { transform: none; animation-timing-function: ease-in; }
  15%, 19% { transform: scale(.86); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 63% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69%, 73% { transform: scale(.9); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-heart-crack-break-left {
  0%, 19% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 52% { transform: translate(-1px, -3.2px) rotate(-9deg) scale(.8); stroke-width: 2.45px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-crack-break-right {
  0%, 19% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31%, 52% { transform: translate(1px, -3.2px) rotate(9deg) scale(.8); stroke-width: 2.45px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-heart-crack-hide {
  0% { opacity: 1; }
  15% { opacity: 0; }
  63%, 100% { opacity: 1; }
}
@keyframes la-heart-crack-show {
  0% { opacity: 0; }
  15% { opacity: 1; }
  63%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-heart-crack .la-heart-crack__heart, .la-heart-crack .la-heart-crack__real, .la-heart-crack .la-heart-crack__left, .la-heart-crack .la-heart-crack__right, .la-heart-crack .la-heart-crack__fx-left, .la-heart-crack .la-heart-crack__fx-right { animation: none !important; } }
`

export function HeartCrackIcon({ size = 24, animate, className, ...props }: HeartCrackIconProps) {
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
      <g className="la-heart-crack__heart">
        <g className="la-heart-crack__real">
          <path d="M12.409 5.824c-.702.792-1.15 1.496-1.415 2.166l2.153 2.156a.5.5 0 0 1 0 .707l-2.293 2.293a.5.5 0 0 0 0 .707L12 15" />
          <path d="M13.508 20.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5a5.5 5.5 0 0 1 9.591-3.677.6.6 0 0 0 .818.001A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5z" />
        </g>
        <g className="la-heart-crack__left">
          <path className="la-heart-crack__fx-left" d="M12.409 5.824a.6.6 0 0 1-.818-.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.508 5.332a2 2 0 0 0 1.5.66l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
        </g>
        <g className="la-heart-crack__right">
          <path className="la-heart-crack__fx-right" d="M12.409 5.824A5.5 5.5 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-1.5.679l-1.1-2.7 2-2L12 15l-1.146-1.147a.5.5 0 0 1 0-.707l2.293-2.293a.5.5 0 0 0 0-.707L10.994 7.99c.265-.67.713-1.374 1.415-2.166" />
        </g>
      </g>
    </svg>
  )
}

export default HeartCrackIcon
