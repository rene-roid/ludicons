import { type SVGProps, useId } from 'react'

export interface KeyboardOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Unplugged: the slash is pulled back and the keyboard heals whole; the first key struck switches the backlight on,
// white keys on a black board, and the fingers run along the top row like keyboard; but the slash strikes back down
// before the line is done and the light goes out along the cut.
const css = `
.la-keyboard-off .la-keyboard-off__key-a, .la-keyboard-off .la-keyboard-off__key-b, .la-keyboard-off .la-keyboard-off__key-c, .la-keyboard-off .la-keyboard-off__key-d, .la-keyboard-off .la-keyboard-off__key-e { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off:hover .la-keyboard-off__key-a, .la-keyboard-off.la-on .la-keyboard-off__key-a { animation: la-keyboard-off-hit .24s .25s both; }
.la-keyboard-off:hover .la-keyboard-off__key-b, .la-keyboard-off.la-on .la-keyboard-off__key-b { animation: la-keyboard-off-hit .24s .33s both; }
.la-keyboard-off:hover .la-keyboard-off__key-c, .la-keyboard-off.la-on .la-keyboard-off__key-c { animation: la-keyboard-off-hit .24s .41s both; }
.la-keyboard-off:hover .la-keyboard-off__key-d, .la-keyboard-off.la-on .la-keyboard-off__key-d { animation: la-keyboard-off-hit .24s .49s both; }
.la-keyboard-off:hover .la-keyboard-off__key-e, .la-keyboard-off.la-on .la-keyboard-off__key-e { animation: la-keyboard-off-hit .24s .57s both; }
.la-keyboard-off .la-keyboard-off__fx-corner { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-space { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-e { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-f { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-b { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-edge { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-light { opacity: 0; transform: scale(0); transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__fx-cut { opacity: 0; }
.la-keyboard-off:hover .la-keyboard-off__slash, .la-keyboard-off.la-on .la-keyboard-off__slash { animation: la-keyboard-off-slash 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-corner, .la-keyboard-off.la-on .la-keyboard-off__fx-corner { animation: la-keyboard-off-corner-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-space, .la-keyboard-off.la-on .la-keyboard-off__fx-space { animation: la-keyboard-off-space-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-e, .la-keyboard-off.la-on .la-keyboard-off__fx-e { animation: la-keyboard-off-e-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-f, .la-keyboard-off.la-on .la-keyboard-off__fx-f { animation: la-keyboard-off-f-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-b, .la-keyboard-off.la-on .la-keyboard-off__fx-b { animation: la-keyboard-off-b-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-edge, .la-keyboard-off.la-on .la-keyboard-off__fx-edge { animation: la-keyboard-off-edge-show 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-light, .la-keyboard-off.la-on .la-keyboard-off__fx-light { animation: la-keyboard-off-light 1.3s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-cut, .la-keyboard-off.la-on .la-keyboard-off__fx-cut { animation: la-keyboard-off-drain 1.3s both; }
@keyframes la-keyboard-off-hit {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.83% { transform: scale(2.2); animation-timing-function: linear; }
  37.5% { transform: scale(2.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  100% { transform: none; }
}
@keyframes la-keyboard-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: linear; }
  15.38% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  15.46% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  53.08% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: linear; }
  59.23%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-keyboard-off-corner-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.15% { opacity: 1; animation-timing-function: steps(1, end); }
  58.38%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-space-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; animation-timing-function: steps(1, end); }
  57.38%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-e-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6.15% { opacity: 1; animation-timing-function: steps(1, end); }
  56.77%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-f-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.69% { opacity: 1; animation-timing-function: steps(1, end); }
  56.15%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-b-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10% { opacity: 1; animation-timing-function: steps(1, end); }
  55.23%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-edge-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.31% { opacity: 1; animation-timing-function: steps(1, end); }
  54.31%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-light {
  0% { opacity: 1; transform: scale(0); animation-timing-function: linear; }
  21.54% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.08% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  86.92%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-keyboard-off-drain {
  0% { stroke-width: 5.2; opacity: 0; animation-timing-function: steps(1, end); }
  59.23% { stroke-width: 5.2; opacity: 1; animation-timing-function: linear; }
  65.38% { stroke-width: 5.2; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  86.15% { stroke-width: 26; opacity: 1; animation-timing-function: steps(1, end); }
  87.08%, 100% { stroke-width: 5.2; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-keyboard-off .la-keyboard-off__key-a, .la-keyboard-off .la-keyboard-off__key-b, .la-keyboard-off .la-keyboard-off__key-c, .la-keyboard-off .la-keyboard-off__key-d, .la-keyboard-off .la-keyboard-off__key-e, .la-keyboard-off .la-keyboard-off__slash, .la-keyboard-off .la-keyboard-off__fx-corner, .la-keyboard-off .la-keyboard-off__fx-space, .la-keyboard-off .la-keyboard-off__fx-e, .la-keyboard-off .la-keyboard-off__fx-f, .la-keyboard-off .la-keyboard-off__fx-b, .la-keyboard-off .la-keyboard-off__fx-edge, .la-keyboard-off .la-keyboard-off__fx-light, .la-keyboard-off .la-keyboard-off__fx-cut { animation: none !important; } }
`

export function KeyboardOffIcon({ size = 24, animate, className, ...props }: KeyboardOffIconProps) {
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
      className={`la-keyboard-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-keyboard-off-off-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle className="la-keyboard-off__fx-light" cx="6" cy="8" r="21" fill="#000" stroke="none" />
          <path className="la-keyboard-off__fx-cut" stroke="#fff" d="m-4-4 32 32" />
        </mask>
        <mask id={`la-keyboard-off-lit-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect width="20" height="16" x="2" y="4" rx="2" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-keyboard-off__key-a" d="M6 8h.01" />
            <path className="la-keyboard-off__key-b" d="M10 8h.01" />
            <path className="la-keyboard-off__key-c" d="M14 8h.01" />
            <path className="la-keyboard-off__key-d" d="M18 8h.01" />
            <path className="la-keyboard-off__key-e" d="M16 12h.01" />
            <path d="M12 12h.01" />
            <path d="M8 12h.01" />
            <path d="M7 16h10" />
          </g>
          <path className="la-keyboard-off__fx-cut" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g mask={`url(#la-keyboard-off-lit-${uid})`}>
        <circle className="la-keyboard-off__fx-light" cx="6" cy="8" r="21" fill="currentColor" stroke="none" />
      </g>
      <g mask={`url(#la-keyboard-off-off-${uid})`}>
        <path className="la-keyboard-off__key-a" d="M6 8h.01" />
        <path className="la-keyboard-off__key-c" d="M14 8h.01" />
        <path className="la-keyboard-off__key-d" d="M18 8h.01" />
        <path d="M8 12h.01" />
        <path d="M7 16h9" />
        <path className="la-keyboard-off__fx-space" d="M16 16h1" />
        <path className="la-keyboard-off__fx-f" d="M12 12h.01" />
        <path className="la-keyboard-off__fx-b" d="M10 8h.01" />
        <path className="la-keyboard-off__fx-e" d="M16 12h.01" />
      </g>
      <path d="M20 4a2 2 0 0 1 2 2" />
      <path d="M22 6v10.41" />
      <path d="M9.69 4H20" />
      <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
      <path className="la-keyboard-off__fx-edge" d="M4 4h5.69" />
      <path className="la-keyboard-off__fx-corner" d="M22 16.41V18a2 2 0 0 1-2 2" />
      <path className="la-keyboard-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default KeyboardOffIcon
