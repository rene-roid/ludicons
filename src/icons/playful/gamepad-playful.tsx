import { type SVGProps, useId } from 'react'

export interface GamepadPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It plays itself: the d-pad turns into a hungry muncher that chomps up the two buttons with a ghost on its tail,
// runs out through one wall and back in through the other, now chasing the ghost, and stops where it was.
const css = `
.la-gamepad-playful .la-gamepad-playful__dpad { transform-box: view-box; transform-origin: 8px 12px; }
.la-gamepad-playful .la-gamepad-playful__fx-ghost { opacity: 0; }
.la-gamepad-playful .la-gamepad-playful__fx-muncher { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-gamepad-playful .la-gamepad-playful__fx-jaw-up { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-gamepad-playful .la-gamepad-playful__fx-jaw-down { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-gamepad-playful:hover .la-gamepad-playful__dpad, .la-gamepad-playful.la-on .la-gamepad-playful__dpad { animation: la-gamepad-playful-dpad 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__fx-muncher, .la-gamepad-playful.la-on .la-gamepad-playful__fx-muncher { animation: la-gamepad-playful-run 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__fx-ghost, .la-gamepad-playful.la-on .la-gamepad-playful__fx-ghost { animation: la-gamepad-playful-ghost 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__fx-jaw-up, .la-gamepad-playful.la-on .la-gamepad-playful__fx-jaw-up { animation: la-gamepad-playful-up 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__fx-jaw-down, .la-gamepad-playful.la-on .la-gamepad-playful__fx-jaw-down { animation: la-gamepad-playful-down 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__a, .la-gamepad-playful.la-on .la-gamepad-playful__a { animation: la-gamepad-playful-b1 1.2s both; }
.la-gamepad-playful:hover .la-gamepad-playful__b, .la-gamepad-playful.la-on .la-gamepad-playful__b { animation: la-gamepad-playful-b2 1.2s both; }
@keyframes la-gamepad-playful-dpad {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  2.5% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  7.5% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  7.58% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  79% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  92% { opacity: 1; transform: none; animation-timing-function: linear; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-gamepad-playful-run {
  0% { opacity: 0; transform: translate(8px, 12px) scale(.5); animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: translate(8px, 12px) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { opacity: 1; transform: translate(8px, 12px); animation-timing-function: linear; }
  51.67% { opacity: 1; transform: translate(26px, 12px); animation-timing-function: steps(1, end); }
  51.75% { opacity: 1; transform: translate(-2px, 12px); animation-timing-function: linear; }
  72% { opacity: 1; transform: translate(8px, 12px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  84% { opacity: 1; transform: translate(8px, 12px) scale(.36); animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: translate(8px, 12px) scale(.36); }
}
@keyframes la-gamepad-playful-ghost {
  0% { opacity: 0; transform: translate(-2px, 12px); animation-timing-function: steps(1, end); }
  14.17% { opacity: 1; transform: translate(-2px, 12px); animation-timing-function: linear; }
  75.58% { opacity: 1; transform: translate(26px, 12px); animation-timing-function: steps(1, end); }
  75.67% { opacity: 0; transform: translate(26px, 12px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(-2px, 12px); }
}
@keyframes la-gamepad-playful-up {
  0% { opacity: 0; transform: rotate(0deg); animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  12.92% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  18.33% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  23.75% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  29.17% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  34.58% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  40% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  45.42% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  50.83% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  56.25% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  61.67% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  67.08% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  72.5% { opacity: 1; transform: rotate(-38deg); animation-timing-function: linear; }
  75.58% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  100% { opacity: 1; transform: rotate(0deg); }
}
@keyframes la-gamepad-playful-down {
  0% { opacity: 0; transform: rotate(0deg); animation-timing-function: steps(1, end); }
  7.5% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  12.92% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  18.33% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  23.75% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  29.17% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  34.58% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  40% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  45.42% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  50.83% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  56.25% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  61.67% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  67.08% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  72.5% { opacity: 1; transform: rotate(38deg); animation-timing-function: linear; }
  75.58% { opacity: 1; transform: rotate(0deg); animation-timing-function: linear; }
  100% { opacity: 1; transform: rotate(0deg); }
}
@keyframes la-gamepad-playful-b1 {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  25.58% { opacity: 0; stroke-width: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 1; stroke-width: .4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  91% { opacity: 1; stroke-width: 2; animation-timing-function: linear; }
  100% { opacity: 1; stroke-width: 2; }
}
@keyframes la-gamepad-playful-b2 {
  0% { opacity: 1; stroke-width: 2; animation-timing-function: steps(1, end); }
  32.58% { opacity: 0; stroke-width: 1; animation-timing-function: steps(1, end); }
  85% { opacity: 1; stroke-width: .4; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96% { opacity: 1; stroke-width: 2; animation-timing-function: linear; }
  100% { opacity: 1; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-playful .la-gamepad-playful__dpad, .la-gamepad-playful .la-gamepad-playful__fx-muncher, .la-gamepad-playful .la-gamepad-playful__fx-ghost, .la-gamepad-playful .la-gamepad-playful__fx-jaw-up, .la-gamepad-playful .la-gamepad-playful__fx-jaw-down, .la-gamepad-playful .la-gamepad-playful__a, .la-gamepad-playful .la-gamepad-playful__b { animation: none !important; } }
`

export function GamepadPlayfulIcon({ size = 24, animate, className, ...props }: GamepadPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-gamepad-playful-screen-${uid}`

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
      className={`la-gamepad-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={screenId}>
          <rect x="3" y="7" width="18" height="10" rx="1" />
        </clipPath>
      </defs>
      <g className="la-gamepad-playful__dpad">
        <line x1="6" x2="10" y1="12" y2="12" />
        <line x1="8" x2="8" y1="10" y2="14" />
      </g>
      <line className="la-gamepad-playful__a" x1="15" x2="15.01" y1="13" y2="13" />
      <line className="la-gamepad-playful__b" x1="18" x2="18.01" y1="11" y2="11" />
      <rect width="20" height="12" x="2" y="6" rx="2" />
      <g clipPath={`url(#${screenId})`}>
        <g className="la-gamepad-playful__fx-muncher">
          <path className="la-gamepad-playful__fx-jaw-up" fill="currentColor" stroke="none" d="M-3.6 0a3.6 3.6 0 0 1 7.2 0z" />
          <path className="la-gamepad-playful__fx-jaw-down" fill="currentColor" stroke="none" d="M-3.6 0a3.6 3.6 0 0 0 7.2 0z" />
        </g>
        <path className="la-gamepad-playful__fx-ghost" fillRule="evenodd" fill="currentColor" stroke="none" d="M-3.1 3.6V-.5a3.1 3.1 0 0 1 6.2 0V3.6L2 2.4 1 3.6 0 2.4-1 3.6-2 2.4zM-1.6-1.6v1.8h1.3v-1.8zM.9-1.6v1.8h1.3v-1.8z" />
      </g>
    </svg>
  )
}

export default GamepadPlayfulIcon
