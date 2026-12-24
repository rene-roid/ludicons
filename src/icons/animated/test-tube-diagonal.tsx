import { type SVGProps, useId } from 'react'

export interface TestTubeDiagonalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A reaction: dark liquid wells up past the line, fizzes with a few bubbles, and sinks back down to the line and out
// of sight (as flask-conical).
const css = `
.la-test-tube-diagonal .la-test-tube-diagonal__fx-ink, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-1, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-2 { opacity: 0; }
.la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-1 { transform-box: view-box; transform-origin: 6px 18.6px; }
.la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-2 { transform-box: view-box; transform-origin: 8.4px 17.6px; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__level, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__level { animation: la-test-tube-diagonal-level 1.05s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-ink, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-ink { animation: la-test-tube-diagonal-ink 1.05s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-bubble-1, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-bubble-1 { animation: la-test-tube-diagonal-bubble-1 1.05s both; }
.la-test-tube-diagonal:hover .la-test-tube-diagonal__fx-bubble-2, .la-test-tube-diagonal.la-on .la-test-tube-diagonal__fx-bubble-2 { animation: la-test-tube-diagonal-bubble-2 1.05s both; }
@keyframes la-test-tube-diagonal-level {
  0%, 16.19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { transform: translate(6.5px, -6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-test-tube-diagonal-ink {
  0% { opacity: 1; transform: translate(-7px, 7px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  16.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { opacity: 1; transform: translate(6.5px, -6.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  98.1% { opacity: 1; transform: translate(-7px, 7px); animation-timing-function: steps(1, end); }
  98.19%, 100% { opacity: 0; transform: translate(-7px, 7px); }
}
@keyframes la-test-tube-diagonal-bubble-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
  30.48% { opacity: 1; transform: translate(2px, -2px); animation-timing-function: linear; }
  53.33% { opacity: 1; transform: translate(8px, -8px); animation-timing-function: steps(1, end); }
  53.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-diagonal-bubble-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
  45.71% { opacity: 1; transform: translate(1.63px, -1.63px); animation-timing-function: linear; }
  68.57% { opacity: 1; transform: translate(6.5px, -6.5px); animation-timing-function: steps(1, end); }
  68.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-test-tube-diagonal .la-test-tube-diagonal__level, .la-test-tube-diagonal .la-test-tube-diagonal__fx-ink, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-1, .la-test-tube-diagonal .la-test-tube-diagonal__fx-bubble-2 { animation: none !important; } }
`

export function TestTubeDiagonalIcon({ size = 24, animate, className, ...props }: TestTubeDiagonalIconProps) {
  const id = `la-test-tube-diagonal-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-test-tube-diagonal${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3z" />
        </clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-test-tube-diagonal__fx-bubble-1" cx="6" cy="18.6" r="1.1" fill="#000" stroke="none" />
          <circle className="la-test-tube-diagonal__fx-bubble-2" cx="8.4" cy="17.6" r="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-test-tube-diagonal__fx-ink" fill="currentColor" stroke="none" d="M-20 16h50v20h-50z" />
        </g>
      </g>
      <path d="M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01 2.83 2.83 0 0 1 0-4L17 3" />
      <path d="m16 2 6 6" />
      <path className="la-test-tube-diagonal__level" d="M12 16H4" />
    </svg>
  )
}

export default TestTubeDiagonalIcon
