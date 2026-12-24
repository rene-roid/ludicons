import { type SVGProps, useId } from 'react'

export interface TestTubesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Poured over: the liquid shows dark up to its line in both tubes, the level in the left one sinks while the right
// one fills up by as much, and after a beat they even out again and the liquid clears.
const css = `
.la-test-tubes .la-test-tubes__fx-ink-a, .la-test-tubes .la-test-tubes__fx-ink-b { opacity: 0; }
.la-test-tubes:hover .la-test-tubes__level-a, .la-test-tubes.la-on .la-test-tubes__level-a { animation: la-test-tubes-level-a 1.05s both; }
.la-test-tubes:hover .la-test-tubes__level-b, .la-test-tubes.la-on .la-test-tubes__level-b { animation: la-test-tubes-level-b 1.05s both; }
.la-test-tubes:hover .la-test-tubes__fx-ink-a, .la-test-tubes.la-on .la-test-tubes__fx-ink-a { animation: la-test-tubes-ink-a 1.05s both; }
.la-test-tubes:hover .la-test-tubes__fx-ink-b, .la-test-tubes.la-on .la-test-tubes__fx-ink-b { animation: la-test-tubes-ink-b 1.05s both; }
@keyframes la-test-tubes-level-a {
  0%, 16.19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { transform: translate(0px, 3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-test-tubes-level-b {
  0%, 16.19% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9%, 100% { transform: none; }
}
@keyframes la-test-tubes-ink-a {
  0% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  16.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { opacity: 1; transform: translate(0px, 3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  98.1% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  98.19%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@keyframes la-test-tubes-ink-b {
  0% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: cubic-bezier(.3, 0, .5, 1); }
  16.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76%, 57.14% { opacity: 1; transform: translate(0px, -9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  98.1% { opacity: 1; transform: translate(0px, 7px); animation-timing-function: steps(1, end); }
  98.19%, 100% { opacity: 0; transform: translate(0px, 7px); }
}
@media (prefers-reduced-motion: reduce) { .la-test-tubes .la-test-tubes__level-a, .la-test-tubes .la-test-tubes__level-b, .la-test-tubes .la-test-tubes__fx-ink-a, .la-test-tubes .la-test-tubes__fx-ink-b { animation: none !important; } }
`

export function TestTubesIcon({ size = 24, animate, className, ...props }: TestTubesIconProps) {
  const id = `la-test-tubes-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-test-tubes${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-left`}>
          <path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22 2.5 2.5 0 0 1 4 19.5V2z" />
        </clipPath>
        <clipPath id={`${id}-right`}>
          <path d="M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-left)`}>
        <path className="la-test-tubes__fx-ink-a" fill="currentColor" stroke="none" d="M3 16h7v18H3z" />
      </g>
      <g clipPath={`url(#${id}-right)`}>
        <path className="la-test-tubes__fx-ink-b" fill="currentColor" stroke="none" d="M14 16h7v18h-7z" />
      </g>
      <path d="M9 2v17.5A2.5 2.5 0 0 1 6.5 22 2.5 2.5 0 0 1 4 19.5V2" />
      <path d="M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V2" />
      <path d="M3 2h7" />
      <path d="M14 2h7" />
      <path className="la-test-tubes__level-a" d="M9 16H4" />
      <path className="la-test-tubes__level-b" d="M20 16h-5" />
    </svg>
  )
}

export default TestTubesIcon
