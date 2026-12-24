import type { SVGProps } from 'react'

export interface MessageCircleHeartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In love: the heart splits in two, they fly up to be a pair of heart eyes, a smile opens under them, and the eyes beat twice; then
// they fall back into each other and are one heart again.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-heart-playful .la-message-circle-heart-playful__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__heart { transform-box: fill-box; transform-origin: center; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-r { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__fx-smile { opacity: 0; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__bubble, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__bubble { animation: la-message-circle-heart-playful-bubble 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__heart, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__heart { animation: la-message-circle-heart-playful-heart 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-eye-l { animation: la-message-circle-heart-playful-eye-l 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-eye-r, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-eye-r { animation: la-message-circle-heart-playful-eye-r 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-smile, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-smile { animation: la-message-circle-heart-playful-smile 1.25s both; }
@keyframes la-message-circle-heart-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-circle-heart-playful-heart {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16% { opacity: 0; transform: scale(1.2); animation-timing-function: steps(1, end); }
  84.8% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-circle-heart-playful-eye-l {
  0% { opacity: 0; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2%, 38.4% { opacity: 1; transform: translate(7.7px, 9.6px) scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: translate(7.7px, 9.6px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.4% { opacity: 1; transform: translate(7.7px, 9.6px) scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { opacity: 1; transform: translate(7.7px, 9.6px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.4%, 76% { opacity: 1; transform: translate(7.7px, 9.6px) scale(.72); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: translate(12px, 12.4px) scale(1.1); }
}
@keyframes la-message-circle-heart-playful-eye-r {
  0% { opacity: 0; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.2%, 38.4% { opacity: 1; transform: translate(16.3px, 9.6px) scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.8% { opacity: 1; transform: translate(16.3px, 9.6px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.4% { opacity: 1; transform: translate(16.3px, 9.6px) scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.8% { opacity: 1; transform: translate(16.3px, 9.6px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70.4%, 76% { opacity: 1; transform: translate(16.3px, 9.6px) scale(.72); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8% { opacity: 1; transform: translate(12px, 12.4px) scale(1.1); animation-timing-function: steps(1, end); }
  84.88%, 100% { opacity: 0; transform: translate(12px, 12.4px) scale(1.1); }
}
@keyframes la-message-circle-heart-playful-smile {
  0% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  25.6% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 72% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: .025; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.8% { opacity: 1; stroke-dasharray: .04 3; stroke-dashoffset: -.48; animation-timing-function: steps(1, end); }
  78.88%, 100% { opacity: 0; stroke-dasharray: .04 3; stroke-dashoffset: -.48; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-heart-playful .la-message-circle-heart-playful__bubble, .la-message-circle-heart-playful .la-message-circle-heart-playful__heart, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-r, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-smile { animation: none !important; } }
`

export function MessageCircleHeartPlayfulIcon({ size = 24, animate, className, ...props }: MessageCircleHeartPlayfulIconProps) {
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
      className={`la-message-circle-heart-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-message-circle-heart-playful__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-heart-playful__heart" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        <path className="la-message-circle-heart-playful__fx-eye-l" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
        <path className="la-message-circle-heart-playful__fx-eye-r" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
        <path className="la-message-circle-heart-playful__fx-smile" pathLength={1} d="M7.6 14.6q4.4 4.4 8.8 0" />
      </g>
    </svg>
  )
}

export default MessageCircleHeartPlayfulIcon
