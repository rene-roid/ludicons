import { type SVGProps, useId } from 'react'

export interface KeyboardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Typing in the dark: the first key struck switches the backlight on and the whole board goes black with the keys
// shining white; the fingers run along the top row and back along the second, each key flaring up as it is hit, then
// the space bar is thumped, the board dips and the light goes out from there.
const css = `
.la-keyboard .la-keyboard__key-a, .la-keyboard .la-keyboard__key-b, .la-keyboard .la-keyboard__key-c, .la-keyboard .la-keyboard__key-d, .la-keyboard .la-keyboard__key-e, .la-keyboard .la-keyboard__key-f, .la-keyboard .la-keyboard__key-g { transform-box: fill-box; transform-origin: center; }
.la-keyboard:hover .la-keyboard__key-a, .la-keyboard.la-on .la-keyboard__key-a { animation: la-keyboard-hit .24s s both; }
.la-keyboard:hover .la-keyboard__key-b, .la-keyboard.la-on .la-keyboard__key-b { animation: la-keyboard-hit .24s .07s both; }
.la-keyboard:hover .la-keyboard__key-c, .la-keyboard.la-on .la-keyboard__key-c { animation: la-keyboard-hit .24s .14s both; }
.la-keyboard:hover .la-keyboard__key-d, .la-keyboard.la-on .la-keyboard__key-d { animation: la-keyboard-hit .24s .21s both; }
.la-keyboard:hover .la-keyboard__key-e, .la-keyboard.la-on .la-keyboard__key-e { animation: la-keyboard-hit .24s .28s both; }
.la-keyboard:hover .la-keyboard__key-f, .la-keyboard.la-on .la-keyboard__key-f { animation: la-keyboard-hit .24s .35s both; }
.la-keyboard:hover .la-keyboard__key-g, .la-keyboard.la-on .la-keyboard__key-g { animation: la-keyboard-hit .24s .42s both; }
.la-keyboard .la-keyboard__fx-light { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-keyboard .la-keyboard__fx-dark { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-keyboard:hover .la-keyboard__space, .la-keyboard.la-on .la-keyboard__space { animation: la-keyboard-space 1.25s both; }
.la-keyboard:hover .la-keyboard__board, .la-keyboard.la-on .la-keyboard__board { animation: la-keyboard-thump 1.25s both; }
.la-keyboard:hover .la-keyboard__fx-light, .la-keyboard.la-on .la-keyboard__fx-light { animation: la-keyboard-light 1.25s both; }
.la-keyboard:hover .la-keyboard__fx-dark, .la-keyboard.la-on .la-keyboard__fx-dark { animation: la-keyboard-dark 1.25s both; }
@keyframes la-keyboard-hit {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: scale(2.2); animation-timing-function: linear; }
  37.5% { transform: scale(2.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-keyboard-space {
  0% { stroke-width: 2px; animation-timing-function: linear; }
  44.8% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.6% { stroke-width: 4px; animation-timing-function: linear; }
  57.6% { stroke-width: 4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { stroke-width: 2px; }
}
@keyframes la-keyboard-thump {
  0% { transform: none; animation-timing-function: linear; }
  45.6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.4% { transform: translate(0px, 1.6px); animation-timing-function: linear; }
  58.4% { transform: translate(0px, 1.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: none; }
}
@keyframes la-keyboard-light {
  0% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  2.4% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17.6% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.6%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-keyboard-dark {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  67.2% { opacity: 1; transform: scale(0.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.2% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  87.6%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-keyboard .la-keyboard__key-a, .la-keyboard .la-keyboard__key-b, .la-keyboard .la-keyboard__key-c, .la-keyboard .la-keyboard__key-d, .la-keyboard .la-keyboard__key-e, .la-keyboard .la-keyboard__key-f, .la-keyboard .la-keyboard__key-g, .la-keyboard .la-keyboard__space, .la-keyboard .la-keyboard__board, .la-keyboard .la-keyboard__fx-light, .la-keyboard .la-keyboard__fx-dark { animation: none !important; } }
`

export function KeyboardIcon({ size = 24, animate, className, ...props }: KeyboardIconProps) {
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
      className={`la-keyboard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-keyboard-off-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-keyboard__fx-light" cx="6" cy="8" r="21" fill="#000" stroke="none" />
          <circle className="la-keyboard__fx-dark" cx="12" cy="16" r="16" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-keyboard-lit-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect width="20" height="16" x="2" y="4" rx="2" fill="#fff" stroke="none" />
          <circle className="la-keyboard__fx-dark" cx="12" cy="16" r="16" fill="#000" stroke="none" />
          <g stroke="#000">
            <path className="la-keyboard__key-a" d="M6 8h.01" />
            <path className="la-keyboard__key-b" d="M10 8h.01" />
            <path className="la-keyboard__key-c" d="M14 8h.01" />
            <path className="la-keyboard__key-d" d="M18 8h.01" />
            <path className="la-keyboard__key-e" d="M16 12h.01" />
            <path className="la-keyboard__key-f" d="M12 12h.01" />
            <path className="la-keyboard__key-g" d="M8 12h.01" />
            <path className="la-keyboard__space" d="M7 16h10" />
          </g>
        </mask>
      </defs>
      <g className="la-keyboard__board">
        <g mask={`url(#la-keyboard-lit-${uid})`}>
          <circle className="la-keyboard__fx-light" cx="6" cy="8" r="21" fill="currentColor" stroke="none" />
        </g>
        <g mask={`url(#la-keyboard-off-${uid})`}>
          <path className="la-keyboard__key-a" d="M6 8h.01" />
          <path className="la-keyboard__key-b" d="M10 8h.01" />
          <path className="la-keyboard__key-c" d="M14 8h.01" />
          <path className="la-keyboard__key-d" d="M18 8h.01" />
          <path className="la-keyboard__key-e" d="M16 12h.01" />
          <path className="la-keyboard__key-f" d="M12 12h.01" />
          <path className="la-keyboard__key-g" d="M8 12h.01" />
          <path className="la-keyboard__space" d="M7 16h10" />
        </g>
        <rect width="20" height="16" x="2" y="4" rx="2" />
      </g>
    </svg>
  )
}

export default KeyboardIcon
