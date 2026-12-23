import type { SVGProps } from 'react'

export interface KeyboardOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls back up into its corner and the keyboard heals whole behind it; a hand starts typing
// along the top row like keyboard, but the slash strikes back down before it reaches the end of the line, each cut
// opens as the tip reaches it, and the blow knocks the keyboard along the slash.
const css = `
.la-keyboard-off .la-keyboard-off__key-a { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__key-b { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__key-c { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__key-d { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__key-e { transform-box: fill-box; transform-origin: center; }
.la-keyboard-off .la-keyboard-off__fx-corner { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-space { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-f { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-b { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-edge { opacity: 0; }
.la-keyboard-off .la-keyboard-off__fx-e { opacity: 0; }
.la-keyboard-off:hover .la-keyboard-off__slash, .la-keyboard-off.la-on .la-keyboard-off__slash { animation: la-keyboard-off-strike 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-corner, .la-keyboard-off.la-on .la-keyboard-off__fx-corner { animation: la-keyboard-off-heal-corner 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-space, .la-keyboard-off.la-on .la-keyboard-off__fx-space { animation: la-keyboard-off-heal-space 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-f, .la-keyboard-off.la-on .la-keyboard-off__fx-f { animation: la-keyboard-off-heal-f 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-b, .la-keyboard-off.la-on .la-keyboard-off__fx-b { animation: la-keyboard-off-heal-b 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-edge, .la-keyboard-off.la-on .la-keyboard-off__fx-edge { animation: la-keyboard-off-heal-edge 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__fx-e, .la-keyboard-off.la-on .la-keyboard-off__fx-e { animation: la-keyboard-off-heal-e 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__key-a, .la-keyboard-off.la-on .la-keyboard-off__key-a { animation: la-keyboard-off-type-a 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__key-b, .la-keyboard-off.la-on .la-keyboard-off__key-b { animation: la-keyboard-off-type-b 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__key-c, .la-keyboard-off.la-on .la-keyboard-off__key-c { animation: la-keyboard-off-type-c 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__key-d, .la-keyboard-off.la-on .la-keyboard-off__key-d { animation: la-keyboard-off-type-d 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__key-e, .la-keyboard-off.la-on .la-keyboard-off__key-e { animation: la-keyboard-off-type-e 1.2s both; }
.la-keyboard-off:hover .la-keyboard-off__sign, .la-keyboard-off.la-on .la-keyboard-off__sign { animation: la-keyboard-off-knock 1.2s both; }
@keyframes la-keyboard-off-strike {
  0%, 2% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; opacity: 1; animation-timing-function: linear; }
  17% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; opacity: 1; animation-timing-function: steps(1, end); }
  17.01%, 62% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; opacity: 0; animation-timing-function: steps(1, end); }
  62.01% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: .94; opacity: 1; animation-timing-function: linear; }
  71%, 100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-keyboard-off-heal-corner {
  0%, 4.4% { opacity: 0; animation-timing-function: steps(1, end); }
  4.41%, 69.65% { opacity: 1; animation-timing-function: steps(1, end); }
  69.66%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-heal-space {
  0%, 6.64% { opacity: 0; animation-timing-function: steps(1, end); }
  6.65%, 68.39% { opacity: 1; animation-timing-function: steps(1, end); }
  68.4%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-heal-f {
  0%, 10% { opacity: 0; animation-timing-function: steps(1, end); }
  10.01%, 66.5% { opacity: 1; animation-timing-function: steps(1, end); }
  66.51%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-heal-b {
  0%, 12.4% { opacity: 0; animation-timing-function: steps(1, end); }
  12.41%, 65.15% { opacity: 1; animation-timing-function: steps(1, end); }
  65.16%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-heal-edge {
  0%, 15.44% { opacity: 0; animation-timing-function: steps(1, end); }
  15.45%, 63.44% { opacity: 1; animation-timing-function: steps(1, end); }
  63.45%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-heal-e {
  0%, 8.4% { opacity: 0; animation-timing-function: steps(1, end); }
  8.41%, 67.4% { opacity: 1; animation-timing-function: steps(1, end); }
  67.41%, 100% { opacity: 0; }
}
@keyframes la-keyboard-off-type-a {
  0%, 20.0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.0%, 26.0% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  39.0%, 100% { transform: none; }
}
@keyframes la-keyboard-off-type-b {
  0%, 28.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.5%, 34.5% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47.5%, 100% { transform: none; }
}
@keyframes la-keyboard-off-type-c {
  0%, 37.0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40.0%, 43.0% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  56.0%, 100% { transform: none; }
}
@keyframes la-keyboard-off-type-d {
  0%, 45.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.5%, 51.5% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64.5%, 100% { transform: none; }
}
@keyframes la-keyboard-off-type-e {
  0%, 54.0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.0%, 60.0% { transform: scale(2); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  73.0%, 100% { transform: none; }
}
@keyframes la-keyboard-off-knock {
  0%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 80% { transform: translate(.8px, .8px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-keyboard-off .la-keyboard-off__slash, .la-keyboard-off .la-keyboard-off__fx-corner, .la-keyboard-off .la-keyboard-off__fx-space, .la-keyboard-off .la-keyboard-off__fx-f, .la-keyboard-off .la-keyboard-off__fx-b, .la-keyboard-off .la-keyboard-off__fx-edge, .la-keyboard-off .la-keyboard-off__fx-e, .la-keyboard-off .la-keyboard-off__key-a, .la-keyboard-off .la-keyboard-off__key-b, .la-keyboard-off .la-keyboard-off__key-c, .la-keyboard-off .la-keyboard-off__key-d, .la-keyboard-off .la-keyboard-off__key-e, .la-keyboard-off .la-keyboard-off__sign { animation: none !important; } }
`

export function KeyboardOffIcon({ size = 24, animate, className, ...props }: KeyboardOffIconProps) {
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
      <g className="la-keyboard-off__sign">
        <path d="M20 4a2 2 0 0 1 2 2" />
        <path d="M22 6v10.41" />
        <path d="M7 16h9" />
        <path d="M9.69 4H20" />
        <path className="la-keyboard-off__key-c" d="M14 8h.01" />
        <path className="la-keyboard-off__key-d" d="M18 8h.01" />
        <path d="M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" />
        <path className="la-keyboard-off__key-a" d="M6 8h.01" />
        <path d="M8 12h.01" />
        <path className="la-keyboard-off__fx-edge" d="M4 4h5.69" />
        <path className="la-keyboard-off__fx-corner" d="M22 16.41V18a2 2 0 0 1-2 2" />
        <path className="la-keyboard-off__fx-space" d="M16 16h1" />
        <path className="la-keyboard-off__fx-f" d="M12 12h.01" />
        <g className="la-keyboard-off__key-b">
          <path className="la-keyboard-off__fx-b" d="M10 8h.01" />
        </g>
        <g className="la-keyboard-off__key-e">
          <path className="la-keyboard-off__fx-e" d="M16 12h.01" />
        </g>
        <path className="la-keyboard-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default KeyboardOffIcon
