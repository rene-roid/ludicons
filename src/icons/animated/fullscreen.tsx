import type { SVGProps } from 'react'

export interface FullscreenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Going full screen: the little window tenses, then blows up until it fills the four corner brackets, knocking them outwards
// into one big closed screen; it holds there and drops back to a window as the brackets ease in.
const css = `
.la-fullscreen .la-fullscreen__fx-nw, .la-fullscreen .la-fullscreen__fx-ne, .la-fullscreen .la-fullscreen__fx-se, .la-fullscreen .la-fullscreen__fx-sw, .la-fullscreen .la-fullscreen__fx-n, .la-fullscreen .la-fullscreen__fx-e, .la-fullscreen .la-fullscreen__fx-s, .la-fullscreen .la-fullscreen__fx-w { opacity: 0; }
.la-fullscreen:hover .la-fullscreen__window, .la-fullscreen.la-on .la-fullscreen__window { animation: la-fullscreen-swap 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-nw, .la-fullscreen.la-on .la-fullscreen__fx-nw { animation: la-fullscreen-grow-nw 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-ne, .la-fullscreen.la-on .la-fullscreen__fx-ne { animation: la-fullscreen-grow-ne 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-se, .la-fullscreen.la-on .la-fullscreen__fx-se { animation: la-fullscreen-grow-se 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-sw, .la-fullscreen.la-on .la-fullscreen__fx-sw { animation: la-fullscreen-grow-sw 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-n, .la-fullscreen.la-on .la-fullscreen__fx-n { animation: la-fullscreen-grow-n 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-e, .la-fullscreen.la-on .la-fullscreen__fx-e { animation: la-fullscreen-grow-e 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-s, .la-fullscreen.la-on .la-fullscreen__fx-s { animation: la-fullscreen-grow-s 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__fx-w, .la-fullscreen.la-on .la-fullscreen__fx-w { animation: la-fullscreen-grow-w 1s both, la-fullscreen-show 1s steps(1, end) both; }
.la-fullscreen:hover .la-fullscreen__nw, .la-fullscreen.la-on .la-fullscreen__nw { animation: la-fullscreen-push-nw 1s both; }
.la-fullscreen:hover .la-fullscreen__ne, .la-fullscreen.la-on .la-fullscreen__ne { animation: la-fullscreen-push-ne 1s both; }
.la-fullscreen:hover .la-fullscreen__se, .la-fullscreen.la-on .la-fullscreen__se { animation: la-fullscreen-push-se 1s both; }
.la-fullscreen:hover .la-fullscreen__sw, .la-fullscreen.la-on .la-fullscreen__sw { animation: la-fullscreen-push-sw 1s both; }
@keyframes la-fullscreen-swap {
  0% { opacity: 0; }
  94%, 100% { opacity: 1; }
}
@keyframes la-fullscreen-show {
  0% { opacity: 1; }
  94%, 100% { opacity: 0; }
}
@keyframes la-fullscreen-grow-nw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(-5px, -6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.2px, -1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-ne {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(5px, -6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(1.2px, -1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-se {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(5px, 6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(1.2px, 1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-sw {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(-5px, 6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.2px, 1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-n {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(0px, -6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(0px, -1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-e {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(-1px, 0px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(5px, 0px); animation-timing-function: steps(1, end); }
  60% { transform: translate(1.2px, 0px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-s {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(0px, 6px); animation-timing-function: steps(1, end); }
  60% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-grow-w {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  20%, 26% { transform: translate(1px, 0px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  42%, 58% { transform: translate(-5px, 0px); animation-timing-function: steps(1, end); }
  60% { transform: translate(-1.2px, 0px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-push-nw {
  0%, 38% { transform: none; animation-timing-function: ease-out; }
  42%, 58% { transform: translate(-1px, -1px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-push-ne {
  0%, 38% { transform: none; animation-timing-function: ease-out; }
  42%, 58% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-push-se {
  0%, 38% { transform: none; animation-timing-function: ease-out; }
  42%, 58% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-fullscreen-push-sw {
  0%, 38% { transform: none; animation-timing-function: ease-out; }
  42%, 58% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fullscreen .la-fullscreen__window, .la-fullscreen .la-fullscreen__fx-nw, .la-fullscreen .la-fullscreen__fx-ne, .la-fullscreen .la-fullscreen__fx-se, .la-fullscreen .la-fullscreen__fx-sw, .la-fullscreen .la-fullscreen__fx-n, .la-fullscreen .la-fullscreen__fx-e, .la-fullscreen .la-fullscreen__fx-s, .la-fullscreen .la-fullscreen__fx-w, .la-fullscreen .la-fullscreen__nw, .la-fullscreen .la-fullscreen__ne, .la-fullscreen .la-fullscreen__se, .la-fullscreen .la-fullscreen__sw { animation: none !important; } }
`

export function FullscreenIcon({ size = 24, animate, className, ...props }: FullscreenIconProps) {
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
      className={`la-fullscreen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-fullscreen__nw" d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path className="la-fullscreen__ne" d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path className="la-fullscreen__se" d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path className="la-fullscreen__sw" d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <rect className="la-fullscreen__window" width="10" height="8" x="7" y="8" rx="1" />
      <path className="la-fullscreen__fx-nw" d="M7 14V9a1 1 0 0 1 1-1h7" />
      <path className="la-fullscreen__fx-ne" d="M9 8h7a1 1 0 0 1 1 1v5" />
      <path className="la-fullscreen__fx-se" d="M17 10v5a1 1 0 0 1-1 1H9" />
      <path className="la-fullscreen__fx-sw" d="M15 16H8a1 1 0 0 1-1-1v-5" />
      <path className="la-fullscreen__fx-n" d="M8 8h8" />
      <path className="la-fullscreen__fx-e" d="M17 9v6" />
      <path className="la-fullscreen__fx-s" d="M8 16h8" />
      <path className="la-fullscreen__fx-w" d="M7 9v6" />
    </svg>
  )
}

export default FullscreenIcon
