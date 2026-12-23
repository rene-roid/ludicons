import { type SVGProps } from 'react'

export interface ParenthesesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An aside is tucked away: the parentheses make room while three dots are typed between them, then clap shut over the dots, stay
// closed a beat, and ease open again, empty.
const css = `
.la-parentheses__fx-dot-l, .la-parentheses__fx-dot-m, .la-parentheses__fx-dot-r { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-parentheses:hover .la-parentheses__left, .la-parentheses.la-on .la-parentheses__left { animation: la-parentheses-left 1.15s both; }
.la-parentheses:hover .la-parentheses__right, .la-parentheses.la-on .la-parentheses__right { animation: la-parentheses-right 1.15s both; }
.la-parentheses:hover .la-parentheses__fx-dot-l, .la-parentheses.la-on .la-parentheses__fx-dot-l { animation: la-parentheses-dot-l 1.15s both; }
.la-parentheses:hover .la-parentheses__fx-dot-m, .la-parentheses.la-on .la-parentheses__fx-dot-m { animation: la-parentheses-dot-m 1.15s both; }
.la-parentheses:hover .la-parentheses__fx-dot-r, .la-parentheses.la-on .la-parentheses__fx-dot-r { animation: la-parentheses-dot-r 1.15s both; }
@keyframes la-parentheses-left {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 48% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  58%, 69% { transform: translateX(3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-parentheses-right {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  30%, 48% { transform: translateX(2px); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  58%, 69% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-parentheses-dot-l {
  0%, 12% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, start); }
  12.1% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  20%, 48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  57% { opacity: 1; transform: translateX(4px); animation-timing-function: steps(1, end); }
  57.1%, 100% { opacity: 0; transform: translateX(4px); }
}
@keyframes la-parentheses-dot-m {
  0%, 20% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, start); }
  20.1% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  28%, 48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  57% { opacity: 1; transform: translateX(0px); animation-timing-function: steps(1, end); }
  57.1%, 100% { opacity: 0; transform: translateX(0px); }
}
@keyframes la-parentheses-dot-r {
  0%, 28% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, start); }
  28.1% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  36%, 48% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  57% { opacity: 1; transform: translateX(-4px); animation-timing-function: steps(1, end); }
  57.1%, 100% { opacity: 0; transform: translateX(-4px); }
}
@media (prefers-reduced-motion: reduce) { .la-parentheses .la-parentheses__left, .la-parentheses .la-parentheses__right, .la-parentheses .la-parentheses__fx-dot-l, .la-parentheses .la-parentheses__fx-dot-m, .la-parentheses .la-parentheses__fx-dot-r { animation: none !important; } }
`

export function ParenthesesIcon({ size = 24, animate, className, ...props }: ParenthesesIconProps) {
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
      className={`la-parentheses${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-parentheses__left" d="M8 21s-4-3-4-9 4-9 4-9" />
      <path className="la-parentheses__right" d="M16 3s4 3 4 9-4 9-4 9" />
      <circle className="la-parentheses__fx-dot-l" cx="8" cy="12" r="1.35" fill="currentColor" stroke="none" />
      <circle className="la-parentheses__fx-dot-m" cx="12" cy="12" r="1.35" fill="currentColor" stroke="none" />
      <circle className="la-parentheses__fx-dot-r" cx="16" cy="12" r="1.35" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default ParenthesesIcon
