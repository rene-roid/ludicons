import type { SVGProps } from 'react'

export interface ZodiacAriesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ram butts: it lowers its head with the horns swept back, holds, slams upwards, and the blow throws the head
// back as the shock flies off the horns; then it lifts its head again.
// The left horn and the neck are one path in Lucide, so __fx stand-ins split them: the neck's foot stays planted.
const css = `
.la-zodiac-aries .la-zodiac-aries__horn-l { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-zodiac-aries .la-zodiac-aries__horn-r { transform-box: view-box; transform-origin: 12px 7.5px; }
.la-zodiac-aries .la-zodiac-aries__fx-horn, .la-zodiac-aries .la-zodiac-aries__fx-neck, .la-zodiac-aries .la-zodiac-aries__fx-shock { opacity: 0; }
.la-zodiac-aries:hover .la-zodiac-aries__ram, .la-zodiac-aries.la-on .la-zodiac-aries__ram { animation: la-zodiac-aries-hide 1000ms steps(1, end) both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-horn, .la-zodiac-aries.la-on .la-zodiac-aries__fx-horn { animation: la-zodiac-aries-show 1000ms steps(1, end) both; }
.la-zodiac-aries:hover .la-zodiac-aries__head, .la-zodiac-aries.la-on .la-zodiac-aries__head { animation: la-zodiac-aries-head 1000ms linear both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-neck, .la-zodiac-aries.la-on .la-zodiac-aries__fx-neck { animation: la-zodiac-aries-neck 1000ms linear both; }
.la-zodiac-aries:hover .la-zodiac-aries__horn-l, .la-zodiac-aries.la-on .la-zodiac-aries__horn-l { animation: la-zodiac-aries-horn-l 1000ms linear both; }
.la-zodiac-aries:hover .la-zodiac-aries__horn-r, .la-zodiac-aries.la-on .la-zodiac-aries__horn-r { animation: la-zodiac-aries-horn-r 1000ms linear both; }
.la-zodiac-aries:hover .la-zodiac-aries__fx-shock, .la-zodiac-aries.la-on .la-zodiac-aries__fx-shock { animation: la-zodiac-aries-shock 1000ms steps(1, end) both; }
@keyframes la-zodiac-aries-hide {
  0% { opacity: 1; }
  0.5% { opacity: 0; }
  99%, 100% { opacity: 1; }
}
@keyframes la-zodiac-aries-show {
  0% { opacity: 0; }
  0.5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-zodiac-aries-head {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28% { transform: translateY(5px); animation-timing-function: ease-in-out; }
  36% { transform: translateY(5.6px); animation-timing-function: cubic-bezier(.6,0,1,.6); }
  45% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  50.5% { transform: translateY(5px); animation-timing-function: linear; }
  64% { transform: translateY(5.2px); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-neck {
  0.5% { opacity: 1; stroke-dasharray: 13.5 40; animation-timing-function: ease-in-out; }
  28% { opacity: 1; stroke-dasharray: 8.5 40; animation-timing-function: ease-in-out; }
  36% { opacity: 1; stroke-dasharray: 7.9 40; animation-timing-function: cubic-bezier(.6,0,1,.6); }
  45% { opacity: 1; stroke-dasharray: 14.5 40; animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  50.5% { opacity: 1; stroke-dasharray: 8.5 40; animation-timing-function: linear; }
  64% { opacity: 1; stroke-dasharray: 8.3 40; animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96%, 98.5% { opacity: 1; stroke-dasharray: 13.5 40; }
  100% { opacity: 0; stroke-dasharray: 13.5 40; }
}
@keyframes la-zodiac-aries-horn-l {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 44% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  50.5% { transform: rotate(12deg); animation-timing-function: ease-in-out; }
  64% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-horn-r {
  0% { transform: none; animation-timing-function: ease-in-out; }
  28%, 44% { transform: rotate(12deg); animation-timing-function: cubic-bezier(.2,.8,.3,1); }
  50.5% { transform: rotate(-12deg); animation-timing-function: ease-in-out; }
  64% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.4,0,.2,1); }
  96%, 100% { transform: none; }
}
@keyframes la-zodiac-aries-shock {
  0% { opacity: 0; }
  48.5% { opacity: 1; }
  69%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-zodiac-aries .la-zodiac-aries__ram, .la-zodiac-aries .la-zodiac-aries__fx-horn, .la-zodiac-aries .la-zodiac-aries__head, .la-zodiac-aries .la-zodiac-aries__fx-neck, .la-zodiac-aries .la-zodiac-aries__horn-l, .la-zodiac-aries .la-zodiac-aries__horn-r, .la-zodiac-aries .la-zodiac-aries__fx-shock { animation: none !important; } }
`

export function ZodiacAriesIcon({ size = 24, animate, className, ...props }: ZodiacAriesIconProps) {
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
      className={`la-zodiac-aries${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-zodiac-aries__head">
        <g className="la-zodiac-aries__horn-r">
          <path d="M12 7.5a4.5 4.5 0 1 1 5 4.5" />
        </g>
        <g className="la-zodiac-aries__horn-l">
          <path className="la-zodiac-aries__fx-horn" d="M7 12a4.5 4.5 0 1 1 5-4.5" />
        </g>
        <path className="la-zodiac-aries__fx-neck" d="M12 7.5V24" />
      </g>
      <path className="la-zodiac-aries__ram" d="M7 12a4.5 4.5 0 1 1 5-4.5V21" />
      <path className="la-zodiac-aries__fx-shock" d="M12 1.8v3M6 2l1.7 2.5M18 2l-1.7 2.5" />
    </svg>
  )
}

export default ZodiacAriesIcon
