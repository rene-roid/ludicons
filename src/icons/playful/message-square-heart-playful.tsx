import { useId, type SVGProps } from 'react'

export interface MessageSquareHeartPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In love: the heart fills up and splits in two, they fly up to be a pair of heart eyes, and beat twice; then
// they fall back into each other and are one heart again, and its ink opens up from the middle until only the outline is left.
// The bubble pops up out of the tip of its tail, as if it had just come in (shared by message-*).
const css = `
.la-message-square-heart-playful .la-message-square-heart-playful__fx-ink, .la-message-square-heart-playful .la-message-square-heart-playful__hole { transform: scale(0); transform-box: view-box; transform-origin: 12px 11px; }
.la-message-square-heart-playful .la-message-square-heart-playful__bubble { transform-box: view-box; transform-origin: 2.4px 21.6px; }
.la-message-square-heart-playful .la-message-square-heart-playful__heart { transform-box: fill-box; transform-origin: center; }
.la-message-square-heart-playful .la-message-square-heart-playful__fx-eye-l, .la-message-square-heart-playful .la-message-square-heart-playful__fx-eye-r { opacity: 0; transform-box: view-box; transform-origin: 0 0; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__bubble, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__bubble { animation: la-message-square-heart-playful-bubble 1.25s both; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__heart, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__heart { animation: la-message-square-heart-playful-heart 1.25s both; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__fx-eye-l, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__fx-eye-l { animation: la-message-square-heart-playful-eye-l 1.25s both; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__fx-eye-r, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__fx-eye-r { animation: la-message-square-heart-playful-eye-r 1.25s both; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__fx-ink, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__fx-ink { animation: la-message-square-heart-playful-fill 1.25s both; }
.la-message-square-heart-playful:hover .la-message-square-heart-playful__hole, .la-message-square-heart-playful.la-on .la-message-square-heart-playful__hole { animation: la-message-square-heart-playful-clear 1.25s both; }
@keyframes la-message-square-heart-playful-bubble {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  7.2% { transform: scale(.76); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.2%, 100% { transform: none; }
}
@keyframes la-message-square-heart-playful-heart {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  16% { opacity: 0; animation-timing-function: steps(1, end); }
  80%, 100% { opacity: 1; }
}
@keyframes la-message-square-heart-playful-eye-l {
  0% { opacity: 0; transform: translate(12px, 11px) scale(1.45); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 11px) scale(1.45); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  28.8%, 37.6% { opacity: 1; transform: translate(7.6px, 10.5px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translate(7.6px, 10.5px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { opacity: 1; transform: translate(7.6px, 10.5px) scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: translate(7.6px, 10.5px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { opacity: 1; transform: translate(7.6px, 10.5px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translate(12px, 11px) scale(1.45); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: translate(12px, 11px) scale(1.45); }
}
@keyframes la-message-square-heart-playful-eye-r {
  0% { opacity: 0; transform: translate(12px, 11px) scale(1.45); animation-timing-function: steps(1, end); }
  16% { opacity: 1; transform: translate(12px, 11px) scale(1.45); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  28.8%, 37.6% { opacity: 1; transform: translate(16.4px, 10.5px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translate(16.4px, 10.5px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { opacity: 1; transform: translate(16.4px, 10.5px) scale(.68); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.2% { opacity: 1; transform: translate(16.4px, 10.5px) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2% { opacity: 1; transform: translate(16.4px, 10.5px) scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { opacity: 1; transform: translate(12px, 11px) scale(1.45); animation-timing-function: steps(1, end); }
  80.08%, 100% { opacity: 0; transform: translate(12px, 11px) scale(1.45); }
}
@keyframes la-message-square-heart-playful-fill {
  0%, 6.4% { transform: scale(0); animation-timing-function: cubic-bezier(.25, .5, .3, 1); }
  15.92% { transform: none; animation-timing-function: steps(1, end); }
  16% { transform: scale(0); animation-timing-function: steps(1, end); }
  80% { transform: none; animation-timing-function: steps(1, end); }
  98.4%, 100% { transform: scale(0); }
}
@keyframes la-message-square-heart-playful-clear {
  0%, 80% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98.32%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-heart-playful .la-message-square-heart-playful__hole, .la-message-square-heart-playful .la-message-square-heart-playful__fx-ink, .la-message-square-heart-playful .la-message-square-heart-playful__bubble, .la-message-square-heart-playful .la-message-square-heart-playful__heart, .la-message-square-heart-playful .la-message-square-heart-playful__fx-eye-l, .la-message-square-heart-playful .la-message-square-heart-playful__fx-eye-r { animation: none !important; } }
`

export function MessageSquareHeartPlayfulIcon({ size = 24, animate, className, ...props }: MessageSquareHeartPlayfulIconProps) {
  const inkId = `la-message-square-heart-playful-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-message-square-heart-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-message-square-heart-playful__hole" fill="#000" stroke="none" d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
        </mask>
      </defs>
      <g className="la-message-square-heart-playful__bubble">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <path className="la-message-square-heart-playful__heart" d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" />
        <g mask={`url(#${inkId})`}><path className="la-message-square-heart-playful__fx-ink" fill="currentColor" stroke="none" d="M7.5 9.5c0 .687.265 1.383.697 1.844l3.009 3.264a1.14 1.14 0 0 0 .407.314 1 1 0 0 0 .783-.004 1.14 1.14 0 0 0 .398-.31l3.008-3.264A2.77 2.77 0 0 0 16.5 9.5 2.5 2.5 0 0 0 12 8a2.5 2.5 0 0 0-4.5 1.5" /></g>
        <path className="la-message-square-heart-playful__fx-eye-l" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
        <path className="la-message-square-heart-playful__fx-eye-r" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
      </g>
    </svg>
  )
}

export default MessageSquareHeartPlayfulIcon
