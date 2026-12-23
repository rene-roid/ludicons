import { type SVGProps, useId } from 'react'

export interface EyeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Spots you: the eye looks left, looks right, looks straight at you and its pupil goes wide, dark and shiny; then it
// blinks.
const css = `
.la-eye .la-eye__fx-wide, .la-eye .la-eye__fx-under, .la-eye .la-eye__fx-half, .la-eye .la-eye__fx-shut { opacity: 0; }
.la-eye .la-eye__fx-wide { transform-box: fill-box; transform-origin: center; }
.la-eye:hover .la-eye__iris, .la-eye.la-on .la-eye__iris { animation: la-eye-iris-show 1.2s steps(1, end) both, la-eye-iris 1.2s both; }
.la-eye:hover .la-eye__fx-wide, .la-eye.la-on .la-eye__fx-wide { animation: la-eye-fx-wide-show 1.2s steps(1, end) both, la-eye-fx-wide 1.2s both; }
.la-eye:hover .la-eye__open, .la-eye.la-on .la-eye__open { animation: la-eye-open-show 1.2s steps(1, end) both; }
.la-eye:hover .la-eye__fx-under, .la-eye.la-on .la-eye__fx-under { animation: la-eye-fx-under-show 1.2s steps(1, end) both; }
.la-eye:hover .la-eye__fx-half, .la-eye.la-on .la-eye__fx-half { animation: la-eye-fx-half-show 1.2s steps(1, end) both; }
.la-eye:hover .la-eye__fx-shut, .la-eye.la-on .la-eye__fx-shut { animation: la-eye-fx-shut-show 1.2s steps(1, end) both; }
@keyframes la-eye-iris-show {
  0% { opacity: 1; }
  56.67% { opacity: 0; }
  85.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-iris {
  0% { transform: none; }
  5.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateX(-3.6px); }
  25.83% { transform: translateX(-3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36.67% { transform: translateX(3.6px); }
  48.33% { transform: translateX(3.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-fx-wide-show {
  0% { opacity: 0; }
  56.67% { opacity: 1; }
  78.33% { opacity: 0; }
}
@keyframes la-eye-fx-wide {
  0% { transform: scale(.8); }
  56.67% { transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-eye-open-show {
  0% { opacity: 1; }
  78.33% { opacity: 0; }
  89.58% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-eye-fx-under-show {
  0% { opacity: 0; }
  78.33% { opacity: 1; }
  81.67% { opacity: 0; }
}
@keyframes la-eye-fx-half-show {
  0% { opacity: 0; }
  78.33% { opacity: 1; }
  81.67% { opacity: 0; }
  85.83% { opacity: 1; }
  89.58% { opacity: 0; }
}
@keyframes la-eye-fx-shut-show {
  0% { opacity: 0; }
  81.67% { opacity: 1; }
  85.83% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-eye .la-eye__iris, .la-eye .la-eye__fx-wide, .la-eye .la-eye__open, .la-eye .la-eye__fx-under, .la-eye .la-eye__fx-half, .la-eye .la-eye__fx-shut { animation: none !important; } }
`

export function EyeIcon({ size = 24, animate, className, ...props }: EyeIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lidsId = `la-eye-lids-${uid}`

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
      className={`la-eye${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={lidsId}>
          <path d="M2.1 12a16 16 0 0 1 19.8 0a10.75 10.75 0 0 1-19.8 0" />
        </clipPath>
      </defs>
      <path className="la-eye__open" d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle className="la-eye__iris" cx="12" cy="12" r="3" />
      <path className="la-eye__fx-wide" fillRule="evenodd" fill="currentColor" stroke="none" d="M12 7.2a4.8 4.8 0 1 0 0 9.6a4.8 4.8 0 1 0 0-9.6zM10.3 8.9a1.5 1.5 0 1 1 0 3a1.5 1.5 0 1 1 0-3z" />
      {/* the wide pupil under the falling lid */}
      <g clipPath={`url(#${lidsId})`}>
        <circle className="la-eye__fx-under" cx="12" cy="12" r="4.8" fill="currentColor" stroke="none" />
      </g>
      <path className="la-eye__fx-half" d="M2.1 12a16 16 0 0 1 19.8 0a10.75 10.75 0 0 1-19.8 0" />
      <path className="la-eye__fx-shut" d="M2.1 12.2q9.9 7.6 19.8 0" />
    </svg>
  )
}

export default EyeIcon
