import type { SVGProps } from 'react'

export interface GamepadDirectionalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The famous cheat code: up, up, down, down, left, right, left, right, each key going down solid under the thumb;
// then all four light up at once and sparkle: thirty extra lives.
const css = `
.la-gamepad-directional .la-gamepad-directional__fx-up { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__fx-down { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__fx-left { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__fx-right { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__fx-star-tl { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gamepad-directional .la-gamepad-directional__fx-star-tr { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gamepad-directional .la-gamepad-directional__fx-star-br { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gamepad-directional .la-gamepad-directional__fx-star-bl { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-gamepad-directional:hover .la-gamepad-directional__up, .la-gamepad-directional.la-on .la-gamepad-directional__up { animation: la-gamepad-directional-up 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-up, .la-gamepad-directional.la-on .la-gamepad-directional__fx-up { animation: la-gamepad-directional-up-lit 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__down, .la-gamepad-directional.la-on .la-gamepad-directional__down { animation: la-gamepad-directional-down 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-down, .la-gamepad-directional.la-on .la-gamepad-directional__fx-down { animation: la-gamepad-directional-down-lit 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__left, .la-gamepad-directional.la-on .la-gamepad-directional__left { animation: la-gamepad-directional-left 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-left, .la-gamepad-directional.la-on .la-gamepad-directional__fx-left { animation: la-gamepad-directional-left-lit 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__right, .la-gamepad-directional.la-on .la-gamepad-directional__right { animation: la-gamepad-directional-right 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-right, .la-gamepad-directional.la-on .la-gamepad-directional__fx-right { animation: la-gamepad-directional-right-lit 1.3s steps(1, end) both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-star-tl, .la-gamepad-directional.la-on .la-gamepad-directional__fx-star-tl { animation: la-gamepad-directional-win 1.3s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-star-tr, .la-gamepad-directional.la-on .la-gamepad-directional__fx-star-tr { animation: la-gamepad-directional-win 1.3s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-star-br, .la-gamepad-directional.la-on .la-gamepad-directional__fx-star-br { animation: la-gamepad-directional-win 1.3s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-star-bl, .la-gamepad-directional.la-on .la-gamepad-directional__fx-star-bl { animation: la-gamepad-directional-win 1.3s both; }
@keyframes la-gamepad-directional-up {
  0% { transform: translate(0, 0); }
  3.85% { transform: translate(0px, 0.8px); }
  10% { transform: translate(0, 0); }
  12.31% { transform: translate(0px, 0.8px); }
  18.46% { transform: translate(0, 0); }
  74.62% { transform: translate(0, 0); }
  93.08% { transform: translate(0, 0); }
  100% { transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-up-lit {
  0% { opacity: 0; transform: translate(0, 0); }
  3.85% { opacity: 1; transform: translate(0px, 0.8px); }
  10% { opacity: 0; transform: translate(0, 0); }
  12.31% { opacity: 1; transform: translate(0px, 0.8px); }
  18.46% { opacity: 0; transform: translate(0, 0); }
  74.62% { opacity: 1; transform: translate(0, 0); }
  93.08% { opacity: 0; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-down {
  0% { transform: translate(0, 0); }
  21.54% { transform: translate(0px, -0.8px); }
  27.69% { transform: translate(0, 0); }
  30% { transform: translate(0px, -0.8px); }
  36.15% { transform: translate(0, 0); }
  74.62% { transform: translate(0, 0); }
  93.08% { transform: translate(0, 0); }
  100% { transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-down-lit {
  0% { opacity: 0; transform: translate(0, 0); }
  21.54% { opacity: 1; transform: translate(0px, -0.8px); }
  27.69% { opacity: 0; transform: translate(0, 0); }
  30% { opacity: 1; transform: translate(0px, -0.8px); }
  36.15% { opacity: 0; transform: translate(0, 0); }
  74.62% { opacity: 1; transform: translate(0, 0); }
  93.08% { opacity: 0; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-left {
  0% { transform: translate(0, 0); }
  39.23% { transform: translate(0.8px, 0px); }
  45.38% { transform: translate(0, 0); }
  56.15% { transform: translate(0.8px, 0px); }
  62.31% { transform: translate(0, 0); }
  74.62% { transform: translate(0, 0); }
  93.08% { transform: translate(0, 0); }
  100% { transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-left-lit {
  0% { opacity: 0; transform: translate(0, 0); }
  39.23% { opacity: 1; transform: translate(0.8px, 0px); }
  45.38% { opacity: 0; transform: translate(0, 0); }
  56.15% { opacity: 1; transform: translate(0.8px, 0px); }
  62.31% { opacity: 0; transform: translate(0, 0); }
  74.62% { opacity: 1; transform: translate(0, 0); }
  93.08% { opacity: 0; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-right {
  0% { transform: translate(0, 0); }
  47.69% { transform: translate(-0.8px, 0px); }
  53.85% { transform: translate(0, 0); }
  64.62% { transform: translate(-0.8px, 0px); }
  70.77% { transform: translate(0, 0); }
  74.62% { transform: translate(0, 0); }
  93.08% { transform: translate(0, 0); }
  100% { transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-right-lit {
  0% { opacity: 0; transform: translate(0, 0); }
  47.69% { opacity: 1; transform: translate(-0.8px, 0px); }
  53.85% { opacity: 0; transform: translate(0, 0); }
  64.62% { opacity: 1; transform: translate(-0.8px, 0px); }
  70.77% { opacity: 0; transform: translate(0, 0); }
  74.62% { opacity: 1; transform: translate(0, 0); }
  93.08% { opacity: 0; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(0, 0); }
}
@keyframes la-gamepad-directional-win {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  74.62% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  83.08% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.92% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.85% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  93.92% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-directional .la-gamepad-directional__up, .la-gamepad-directional .la-gamepad-directional__fx-up, .la-gamepad-directional .la-gamepad-directional__down, .la-gamepad-directional .la-gamepad-directional__fx-down, .la-gamepad-directional .la-gamepad-directional__left, .la-gamepad-directional .la-gamepad-directional__fx-left, .la-gamepad-directional .la-gamepad-directional__right, .la-gamepad-directional .la-gamepad-directional__fx-right, .la-gamepad-directional .la-gamepad-directional__fx-star-tl, .la-gamepad-directional .la-gamepad-directional__fx-star-tr, .la-gamepad-directional .la-gamepad-directional__fx-star-br, .la-gamepad-directional .la-gamepad-directional__fx-star-bl { animation: none !important; } }
`

export function GamepadDirectionalIcon({ size = 24, animate, className, ...props }: GamepadDirectionalIconProps) {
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
      className={`la-gamepad-directional${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-gamepad-directional__down" d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z" />
      <path className="la-gamepad-directional__right" d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
      <path className="la-gamepad-directional__left" d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z" />
      <path className="la-gamepad-directional__up" d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
      <path className="la-gamepad-directional__fx-down" fill="currentColor" d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z" />
      <path className="la-gamepad-directional__fx-right" fill="currentColor" d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
      <path className="la-gamepad-directional__fx-left" fill="currentColor" d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z" />
      <path className="la-gamepad-directional__fx-up" fill="currentColor" d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
      <path className="la-gamepad-directional__fx-star-tl" fill="currentColor" stroke="none" d="M4 0.8Q4.7 3.3 7.2 4Q4.7 4.7 4 7.2Q3.3 4.7 0.8 4Q3.3 3.3 4 0.8z" />
      <path className="la-gamepad-directional__fx-star-tr" fill="currentColor" stroke="none" d="M20 0.8Q20.7 3.3 23.2 4Q20.7 4.7 20 7.2Q19.3 4.7 16.8 4Q19.3 3.3 20 0.8z" />
      <path className="la-gamepad-directional__fx-star-br" fill="currentColor" stroke="none" d="M20 16.8Q20.7 19.3 23.2 20Q20.7 20.7 20 23.2Q19.3 20.7 16.8 20Q19.3 19.3 20 16.8z" />
      <path className="la-gamepad-directional__fx-star-bl" fill="currentColor" stroke="none" d="M4 16.8Q4.7 19.3 7.2 20Q4.7 20.7 4 23.2Q3.3 20.7 0.8 20Q3.3 19.3 4 16.8z" />
    </svg>
  )
}

export default GamepadDirectionalIcon
