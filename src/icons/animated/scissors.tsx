import { type SVGProps } from 'react'

export interface ScissorsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snip, snip: the scissors open a little wider, shut, open and shut once more, and ease open again. The long blade
// is split at the screw so the blades can close further than the handles.
const css = `
.la-scissors .la-scissors__blade-up, .la-scissors .la-scissors__blade-down, .la-scissors .la-scissors__hand-up, .la-scissors .la-scissors__hand-down { transform-box: view-box; transform-origin: 12px 12px; }
.la-scissors .la-scissors__fx-ink { opacity: 0; }
.la-scissors:hover .la-scissors__blade-up, .la-scissors.la-on .la-scissors__blade-up { animation: la-scissors-blade-up 0.95s both; }
.la-scissors:hover .la-scissors__blade-down, .la-scissors.la-on .la-scissors__blade-down { animation: la-scissors-blade-down 0.95s both; }
.la-scissors:hover .la-scissors__hand-up, .la-scissors.la-on .la-scissors__hand-up { animation: la-scissors-hand-up 0.95s both; }
.la-scissors:hover .la-scissors__hand-down, .la-scissors.la-on .la-scissors__hand-down { animation: la-scissors-hand-down 0.95s both; }
.la-scissors:hover .la-scissors__whole, .la-scissors.la-on .la-scissors__whole { animation: la-scissors-whole 0.95s both; }
.la-scissors:hover .la-scissors__fx-ink, .la-scissors.la-on .la-scissors__fx-ink { animation: la-scissors-fx-ink 0.95s both; }
@keyframes la-scissors-blade-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.47% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  24.21%, 27.37% { transform: rotate(42deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43.16% { transform: rotate(-8deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  57.89%, 63.16% { transform: rotate(42deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-scissors-blade-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.47% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  24.21%, 27.37% { transform: rotate(-42deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43.16% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  57.89%, 63.16% { transform: rotate(-42deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-scissors-hand-up {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.47% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  24.21%, 27.37% { transform: rotate(13deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43.16% { transform: rotate(-5deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  57.89%, 63.16% { transform: rotate(13deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-scissors-hand-down {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  9.47% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  24.21%, 27.37% { transform: rotate(-13deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  43.16% { transform: rotate(5deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  57.89%, 63.16% { transform: rotate(-13deg) scale(.95); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.74%, 100% { transform: none; }
}
@keyframes la-scissors-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 1; }
}
@keyframes la-scissors-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  95.26%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-scissors .la-scissors__blade-up, .la-scissors .la-scissors__blade-down, .la-scissors .la-scissors__hand-up, .la-scissors .la-scissors__hand-down, .la-scissors .la-scissors__whole, .la-scissors .la-scissors__fx-ink { animation: none !important; } }
`

export function ScissorsIcon({ size = 24, animate, className, ...props }: ScissorsIconProps) {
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
      className={`la-scissors${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-scissors__hand-down">
        <circle cx="6" cy="6" r="3" />
        <path d="M8.12 8.12 12 12" />
      </g>
      <path className="la-scissors__blade-down" d="M14.8 14.8 20 20" />
      <circle className="la-scissors__hand-up" cx="6" cy="18" r="3" />
      <path className="la-scissors__whole" d="M20 4 8.12 15.88" />
      <g className="la-scissors__blade-up">
        <path className="la-scissors__fx-ink" d="M20 4 12 12" />
      </g>
      <g className="la-scissors__hand-up">
        <path className="la-scissors__fx-ink" d="M12 12 8.12 15.88" />
      </g>
    </svg>
  )
}

export default ScissorsIcon
