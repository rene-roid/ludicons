import type { SVGProps } from 'react'

export interface ZodiacCapricornIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sea-goat lashes its fish tail: the tail coils in, whips out and up behind it, hangs there a moment, then
// slaps back down. __fx stand-ins split the tail from the back so it can bend at two joints; the curl trails last.
const css = `
.la-zodiac-capricorn .la-zodiac-capricorn__tail { transform-box: view-box; transform-origin: 14px 8px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fin { transform-box: view-box; transform-origin: 14px 14px; }
.la-zodiac-capricorn .la-zodiac-capricorn__fx-back, .la-zodiac-capricorn .la-zodiac-capricorn__fx-tail { opacity: 0; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__still, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__still { animation: la-zodiac-capricorn-hide 960ms steps(1, end) both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-back, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-back { animation: la-zodiac-capricorn-show 960ms steps(1, end) both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fx-tail, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fx-tail { animation: la-zodiac-capricorn-show 960ms steps(1, end) both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__tail, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__tail { animation: la-zodiac-capricorn-tail 960ms linear both; }
.la-zodiac-capricorn:hover .la-zodiac-capricorn__fin, .la-zodiac-capricorn.la-on .la-zodiac-capricorn__fin { animation: la-zodiac-capricorn-fin 960ms linear both; }
@keyframes la-zodiac-capricorn-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-capricorn-show {
  0% { opacity: 0; }
  0.5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-zodiac-capricorn-tail {
  0% { transform: none; animation-timing-function: ease-in-out; }
  20.83% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  35.42% { transform: rotate(-15deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  56.25% { transform: rotate(-17deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  72.92%, 100% { transform: none; }
}
@keyframes la-zodiac-capricorn-fin {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22.92% { transform: rotate(10deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  40.63% { transform: rotate(-26deg); animation-timing-function: ease-in-out; }
  58.33% { transform: rotate(-34deg); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  77.08% { transform: rotate(4deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  93.75%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-capricorn .la-zodiac-capricorn__still, .la-zodiac-capricorn .la-zodiac-capricorn__fx-back, .la-zodiac-capricorn .la-zodiac-capricorn__fx-tail, .la-zodiac-capricorn .la-zodiac-capricorn__tail, .la-zodiac-capricorn .la-zodiac-capricorn__fin { animation: none !important; } }
`

export function ZodiacCapricornIcon({ size = 24, animate, className, ...props }: ZodiacCapricornIconProps) {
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
      className={`la-zodiac-capricorn${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M7 19V6a3 3 0 0 0-3-3" />
      <path className="la-zodiac-capricorn__still" d="M11 21a3 3 0 0 0 3-3V6.5a1 1 0 0 0-7 0" />
      <path className="la-zodiac-capricorn__fx-back" d="M14 8V6.5a1 1 0 0 0-7 0" />
      <g className="la-zodiac-capricorn__tail">
        <path className="la-zodiac-capricorn__fx-tail" d="M14 8v6" />
        <g className="la-zodiac-capricorn__fin">
          <path className="la-zodiac-capricorn__fx-tail" d="M11 21a3 3 0 0 0 3-3V14" />
          <circle cx="17" cy="17" r="3" />
        </g>
      </g>
    </svg>
  )
}

export default ZodiacCapricornIcon
