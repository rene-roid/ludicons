import type { SVGProps } from 'react'

export interface KeyboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing: the keys are struck one after another in a run along the top row and back along the second, each
// swelling under the finger, then the space bar is thumped and the whole keyboard dips.
const css = `
.la-keyboard .la-keyboard__key-a { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-b { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-c { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-d { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-e { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-f { transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__key-g { transform-box: fill-box; transform-origin: center; }
.la-keyboard:hover .la-keyboard__key-a, .la-keyboard.la-on .la-keyboard__key-a { animation: la-keyboard-type-a 1.1s both; }
.la-keyboard:hover .la-keyboard__key-b, .la-keyboard.la-on .la-keyboard__key-b { animation: la-keyboard-type-b 1.1s both; }
.la-keyboard:hover .la-keyboard__key-c, .la-keyboard.la-on .la-keyboard__key-c { animation: la-keyboard-type-c 1.1s both; }
.la-keyboard:hover .la-keyboard__key-d, .la-keyboard.la-on .la-keyboard__key-d { animation: la-keyboard-type-d 1.1s both; }
.la-keyboard:hover .la-keyboard__key-e, .la-keyboard.la-on .la-keyboard__key-e { animation: la-keyboard-type-e 1.1s both; }
.la-keyboard:hover .la-keyboard__key-f, .la-keyboard.la-on .la-keyboard__key-f { animation: la-keyboard-type-f 1.1s both; }
.la-keyboard:hover .la-keyboard__key-g, .la-keyboard.la-on .la-keyboard__key-g { animation: la-keyboard-type-g 1.1s both; }
.la-keyboard:hover .la-keyboard__space, .la-keyboard.la-on .la-keyboard__space { animation: la-keyboard-space 1.1s both; }
.la-keyboard:hover .la-keyboard__board, .la-keyboard.la-on .la-keyboard__board { animation: la-keyboard-thump 1.1s both; }
@keyframes la-keyboard-type-a {
  0%, 1% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  4%, 7% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  20%, 100% { transform: none; }
}
@keyframes la-keyboard-type-b {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11%, 14% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  27%, 100% { transform: none; }
}
@keyframes la-keyboard-type-c {
  0%, 15% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 21% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  34%, 100% { transform: none; }
}
@keyframes la-keyboard-type-d {
  0%, 22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 28% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  41%, 100% { transform: none; }
}
@keyframes la-keyboard-type-e {
  0%, 29% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 35% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-keyboard-type-f {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39%, 42% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  55%, 100% { transform: none; }
}
@keyframes la-keyboard-type-g {
  0%, 43% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 49% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-keyboard-space {
  0%, 52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58%, 66% { transform: translateY(1.3px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-keyboard-thump {
  0%, 57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61%, 68% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  90%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-keyboard .la-keyboard__key-a, .la-keyboard .la-keyboard__key-b, .la-keyboard .la-keyboard__key-c, .la-keyboard .la-keyboard__key-d, .la-keyboard .la-keyboard__key-e, .la-keyboard .la-keyboard__key-f, .la-keyboard .la-keyboard__key-g, .la-keyboard .la-keyboard__space, .la-keyboard .la-keyboard__board { animation: none !important; } }
`

export function KeyboardIcon({ size = 24, animate, className, ...props }: KeyboardIconProps) {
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
      className={`la-keyboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-keyboard__board">
        <path className="la-keyboard__key-a" d="M6 8h.01" />
        <path className="la-keyboard__key-b" d="M10 8h.01" />
        <path className="la-keyboard__key-c" d="M14 8h.01" />
        <path className="la-keyboard__key-d" d="M18 8h.01" />
        <path className="la-keyboard__key-e" d="M16 12h.01" />
        <path className="la-keyboard__key-f" d="M12 12h.01" />
        <path className="la-keyboard__key-g" d="M8 12h.01" />
        <path className="la-keyboard__space" d="M7 16h10" />
        <rect width="20" height="16" x="2" y="4" rx="2" />
      </g>
    </svg>
  )
}

export default KeyboardIcon
