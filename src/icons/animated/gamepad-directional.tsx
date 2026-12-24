import { type SVGProps, useId } from 'react'

export interface GamepadDirectionalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A thumb rolls once round the pad: up, right, down, left, each key goes down and closes up solid, and opens again as
// the thumb moves on to the next.
const css = `
.la-gamepad-directional .la-gamepad-directional__hole-down { transform-box: view-box; transform-origin: 12px 18.9px; }
.la-gamepad-directional .la-gamepad-directional__fx-down { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__hole-right { transform-box: view-box; transform-origin: 18.9px 12px; }
.la-gamepad-directional .la-gamepad-directional__fx-right { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__hole-left { transform-box: view-box; transform-origin: 5.1px 12px; }
.la-gamepad-directional .la-gamepad-directional__fx-left { opacity: 0; }
.la-gamepad-directional .la-gamepad-directional__hole-up { transform-box: view-box; transform-origin: 12px 5.1px; }
.la-gamepad-directional .la-gamepad-directional__fx-up { opacity: 0; }
.la-gamepad-directional:hover .la-gamepad-directional__down, .la-gamepad-directional.la-on .la-gamepad-directional__down { animation: la-gamepad-directional-down 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__hole-down, .la-gamepad-directional.la-on .la-gamepad-directional__hole-down { animation: la-gamepad-directional-hole-down 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-down, .la-gamepad-directional.la-on .la-gamepad-directional__fx-down { animation: la-gamepad-directional-down-fx 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__right, .la-gamepad-directional.la-on .la-gamepad-directional__right { animation: la-gamepad-directional-right 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__hole-right, .la-gamepad-directional.la-on .la-gamepad-directional__hole-right { animation: la-gamepad-directional-hole-right 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-right, .la-gamepad-directional.la-on .la-gamepad-directional__fx-right { animation: la-gamepad-directional-right-fx 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__left, .la-gamepad-directional.la-on .la-gamepad-directional__left { animation: la-gamepad-directional-left 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__hole-left, .la-gamepad-directional.la-on .la-gamepad-directional__hole-left { animation: la-gamepad-directional-hole-left 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-left, .la-gamepad-directional.la-on .la-gamepad-directional__fx-left { animation: la-gamepad-directional-left-fx 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__up, .la-gamepad-directional.la-on .la-gamepad-directional__up { animation: la-gamepad-directional-up 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__hole-up, .la-gamepad-directional.la-on .la-gamepad-directional__hole-up { animation: la-gamepad-directional-hole-up 1s both; }
.la-gamepad-directional:hover .la-gamepad-directional__fx-up, .la-gamepad-directional.la-on .la-gamepad-directional__fx-up { animation: la-gamepad-directional-up-fx 1s both; }
@keyframes la-gamepad-directional-down {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45%, 52% { transform: translate(0px, -0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-hole-down {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46%, 53% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-down-fx {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-gamepad-directional-right {
  0%, 16.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.5%, 35.5% { transform: translate(-0.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.5%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-hole-right {
  0%, 16.5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  29.5%, 36.5% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.5%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-right-fx {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-gamepad-directional-left {
  0%, 49.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.5%, 68.5% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.5%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-hole-left {
  0%, 49.5% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62.5%, 69.5% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-left-fx {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@keyframes la-gamepad-directional-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12%, 19% { transform: translate(0px, 0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-hole-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13%, 20% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 100% { transform: none; }
}
@keyframes la-gamepad-directional-up-fx {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.5%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-gamepad-directional .la-gamepad-directional__down, .la-gamepad-directional .la-gamepad-directional__hole-down, .la-gamepad-directional .la-gamepad-directional__fx-down, .la-gamepad-directional .la-gamepad-directional__right, .la-gamepad-directional .la-gamepad-directional__hole-right, .la-gamepad-directional .la-gamepad-directional__fx-right, .la-gamepad-directional .la-gamepad-directional__left, .la-gamepad-directional .la-gamepad-directional__hole-left, .la-gamepad-directional .la-gamepad-directional__fx-left, .la-gamepad-directional .la-gamepad-directional__up, .la-gamepad-directional .la-gamepad-directional__hole-up, .la-gamepad-directional .la-gamepad-directional__fx-up { animation: none !important; } }
`

export function GamepadDirectionalIcon({ size = 24, animate, className, ...props }: GamepadDirectionalIconProps) {
  const id = `la-gamepad-directional-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={`${id}-m-down`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-gamepad-directional__hole-down" fill="#000" stroke="none" d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z" />
        </mask>
        <mask id={`${id}-m-right`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-gamepad-directional__hole-right" fill="#000" stroke="none" d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
        </mask>
        <mask id={`${id}-m-left`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-gamepad-directional__hole-left" fill="#000" stroke="none" d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z" />
        </mask>
        <mask id={`${id}-m-up`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-gamepad-directional__hole-up" fill="#000" stroke="none" d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
        </mask>
      </defs>
      <g className="la-gamepad-directional__down">
        <path d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z" />
        <g mask={`url(#${id}-m-down)`}>
          <path className="la-gamepad-directional__fx-down" fill="currentColor" stroke="none" d="M11.146 15.854a1.207 1.207 0 0 1 1.708 0l1.56 1.56A2 2 0 0 1 15 18.828V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2.172a2 2 0 0 1 .586-1.414z" />
        </g>
      </g>
      <g className="la-gamepad-directional__right">
        <path d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
        <g mask={`url(#${id}-m-right)`}>
          <path className="la-gamepad-directional__fx-right" fill="currentColor" stroke="none" d="M18.828 15a2 2 0 0 1-1.414-.586l-1.56-1.56a1.207 1.207 0 0 1 0-1.708l1.56-1.56A2 2 0 0 1 18.828 9H21a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
        </g>
      </g>
      <g className="la-gamepad-directional__left">
        <path d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z" />
        <g mask={`url(#${id}-m-left)`}>
          <path className="la-gamepad-directional__fx-left" fill="currentColor" stroke="none" d="M6.586 14.414A2 2 0 0 1 5.172 15H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h2.172a2 2 0 0 1 1.414.586l1.56 1.56a1.207 1.207 0 0 1 0 1.708z" />
        </g>
      </g>
      <g className="la-gamepad-directional__up">
        <path d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
        <g mask={`url(#${id}-m-up)`}>
          <path className="la-gamepad-directional__fx-up" fill="currentColor" stroke="none" d="M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.172a2 2 0 0 1-.586 1.414l-1.56 1.56a1.207 1.207 0 0 1-1.708 0l-1.56-1.56A2 2 0 0 1 9 5.172z" />
        </g>
      </g>
    </svg>
  )
}

export default GamepadDirectionalIcon
