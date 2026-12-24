import { type SVGProps, useId } from 'react'

export interface TestTubeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A reaction: dark liquid wells up past the line, fizzes with a few bubbles, and sinks back down to the line and out
// of sight (as flask-conical).
const css = `
.la-test-tube .la-test-tube__fx-ink, .la-test-tube .la-test-tube__fx-bubble-1, .la-test-tube .la-test-tube__fx-bubble-2 { opacity: 0; }
.la-test-tube .la-test-tube__fx-bubble-1 { transform-box: view-box; transform-origin: 11.5px 19px; }
.la-test-tube .la-test-tube__fx-bubble-2 { transform-box: view-box; transform-origin: 12.6px 18px; }
.la-test-tube:hover .la-test-tube__level, .la-test-tube.la-on .la-test-tube__level { animation: la-test-tube-level 1.05s both; }
.la-test-tube:hover .la-test-tube__fx-ink, .la-test-tube.la-on .la-test-tube__fx-ink { animation: la-test-tube-ink 1.05s both; }
.la-test-tube:hover .la-test-tube__fx-bubble-1, .la-test-tube.la-on .la-test-tube__fx-bubble-1 { animation: la-test-tube-bubble-1 1.05s both; }
.la-test-tube:hover .la-test-tube__fx-bubble-2, .la-test-tube.la-on .la-test-tube__fx-bubble-2 { animation: la-test-tube-bubble-2 1.05s both; }
@keyframes la-test-tube-level {
  0%, 16.19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { transform: translate(0px, -10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-test-tube-ink {
  0% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  16.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { opacity: 1; transform: translate(0px, -10px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  98.1% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  98.19%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-test-tube-bubble-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  21.9% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
  30.48% { opacity: 1; transform: translate(0px, -2.38px); animation-timing-function: linear; }
  53.33% { opacity: 1; transform: translate(0px, -9.5px); animation-timing-function: steps(1, end); }
  53.43%, 100% { opacity: 0; transform: none; }
}
@keyframes la-test-tube-bubble-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  37.14% { opacity: 1; transform: scale(.4); animation-timing-function: ease-out; }
  45.71% { opacity: 1; transform: translate(0px, -2px); animation-timing-function: linear; }
  68.57% { opacity: 1; transform: translate(0px, -8px); animation-timing-function: steps(1, end); }
  68.67%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-test-tube .la-test-tube__level, .la-test-tube .la-test-tube__fx-ink, .la-test-tube .la-test-tube__fx-bubble-1, .la-test-tube .la-test-tube__fx-bubble-2 { animation: none !important; } }
`

export function TestTubeIcon({ size = 24, animate, className, ...props }: TestTubeIconProps) {
  const id = `la-test-tube-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-test-tube${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}>
          <path d="M9.5 2v17.5c0 1.4 1.1 2.5 2.5 2.5s2.5-1.1 2.5-2.5V2z" />
        </clipPath>
        <mask id={`${id}-fizz`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-test-tube__fx-bubble-1" cx="11.5" cy="19" r="1" fill="#000" stroke="none" />
          <circle className="la-test-tube__fx-bubble-2" cx="12.6" cy="18" r=".9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g clipPath={`url(#${id}-glass)`}>
        <g mask={`url(#${id}-fizz)`}>
          <path className="la-test-tube__fx-ink" fill="currentColor" stroke="none" d="M8 16h8v20H8z" />
        </g>
      </g>
      <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
      <path d="M8.5 2h7" />
      <path className="la-test-tube__level" d="M14.5 16h-5" />
    </svg>
  )
}

export default TestTubeIcon
