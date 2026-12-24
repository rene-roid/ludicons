import { useId, type SVGProps } from 'react'

export interface MessageCircleHeartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In love: the heart fills up and splits in two, they fly up to be a pair of heart eyes, and beat twice; then
// they fall back into each other and are one heart again, and its ink opens up from the middle until only the outline is left.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-circle-heart-playful .la-message-circle-heart-playful__fx-ink, .la-message-circle-heart-playful .la-message-circle-heart-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 12.6px; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__bubble { transform-box: view-box; transform-origin: 2.3px 21.7px; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__heart { transform-box: fill-box; transform-origin: center; }
.la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-r { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__bubble, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__bubble { animation: la-message-circle-heart-playful-bubble 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__heart, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__heart { animation: la-message-circle-heart-playful-heart 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-eye-l { animation: la-message-circle-heart-playful-eye-l 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-eye-r, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-eye-r { animation: la-message-circle-heart-playful-eye-r 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__fx-ink, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__fx-ink { animation: la-message-circle-heart-playful-fill 1.25s both; }
.la-message-circle-heart-playful:hover .la-message-circle-heart-playful__hole, .la-message-circle-heart-playful.la-on .la-message-circle-heart-playful__hole { animation: la-message-circle-heart-playful-clear 1.25s both; }
@keyframes la-message-circle-heart-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-circle-heart-playful-heart {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-message-circle-heart-playful-eye-l {
  0% { opacity: 0; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  28.8%, 37.6% { opacity: 1; transform: translate(7.7px, 11.2px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translate(7.7px, 11.2px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { opacity: 1; transform: translate(7.7px, 11.2px) scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: translate(7.7px, 11.2px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { opacity: 1; transform: translate(7.7px, 11.2px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: translate(12px, 12.4px) scale(1.45); }
}
@keyframes la-message-circle-heart-playful-eye-r {
  0% { opacity: 0; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  28.8%, 37.6% { opacity: 1; transform: translate(16.3px, 11.2px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translate(16.3px, 11.2px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { opacity: 1; transform: translate(16.3px, 11.2px) scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: translate(16.3px, 11.2px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { opacity: 1; transform: translate(16.3px, 11.2px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translate(12px, 12.4px) scale(1.45); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: translate(12px, 12.4px) scale(1.45); }
}
@keyframes la-message-circle-heart-playful-fill {
  0%, 6.4% { transform: scale(0); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  15.92% { transform: none; animation-timing-function: steps(1, end); }
  16% { transform: scale(0); animation-timing-function: steps(1, end); }
  80% { transform: none; animation-timing-function: steps(1, end); }
  98.4%, 100% { transform: scale(0); }
}
@keyframes la-message-circle-heart-playful-clear {
  0%, 80% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-circle-heart-playful .la-message-circle-heart-playful__hole, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-ink, .la-message-circle-heart-playful .la-message-circle-heart-playful__bubble, .la-message-circle-heart-playful .la-message-circle-heart-playful__heart, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-l, .la-message-circle-heart-playful .la-message-circle-heart-playful__fx-eye-r { animation: none !important; } }
`

export function MessageCircleHeartPlayfulIcon({ size = 24, animate, className, ...props }: MessageCircleHeartPlayfulIconProps) {
  const inkId = `la-message-circle-heart-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-message-circle-heart-playful__hole" fill="#000" stroke="none" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        </mask>
      </defs>
      <g className="la-message-circle-heart-playful__bubble">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
        <path className="la-message-circle-heart-playful__heart" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />
        <g mask={`url(#${inkId})`}><path className="la-message-circle-heart-playful__fx-ink" fill="currentColor" stroke="none" d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" /></g>
        <path className="la-message-circle-heart-playful__fx-eye-l" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
        <path className="la-message-circle-heart-playful__fx-eye-r" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
      </g>
    </svg>
  )
}

export default MessageCircleHeartPlayfulIcon
