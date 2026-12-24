import { type SVGProps } from 'react'

export interface NepaliRupeePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The only flag in the world that is not a rectangle: the sign gives way to a pole and the two pennants of Nepal,
// moon and sun cut out of them, run up it and fly in the wind.
const css = `
.la-nepali-rupee-playful .la-nepali-rupee-playful__sign { transform-box: view-box; transform-origin: 12px 12px; }
.la-nepali-rupee-playful .la-nepali-rupee-playful__fx-pole { opacity: 0; transform-box: view-box; transform-origin: 4px 23px; }
.la-nepali-rupee-playful .la-nepali-rupee-playful__fx-hoist { opacity: 0; transform-box: view-box; transform-origin: 4px 2px; }
.la-nepali-rupee-playful .la-nepali-rupee-playful__fx-hoist-wind { transform-box: view-box; transform-origin: 4px 10px; }
.la-nepali-rupee-playful:hover .la-nepali-rupee-playful__sign, .la-nepali-rupee-playful.la-on .la-nepali-rupee-playful__sign { animation: la-nepali-rupee-playful-sign 1.25s both, la-nepali-rupee-playful-hide-sign 1.25s steps(1, end) both; }
.la-nepali-rupee-playful:hover .la-nepali-rupee-playful__fx-pole, .la-nepali-rupee-playful.la-on .la-nepali-rupee-playful__fx-pole { animation: la-nepali-rupee-playful-pole 1.25s both, la-nepali-rupee-playful-show-pole 1.25s steps(1, end) both; }
.la-nepali-rupee-playful:hover .la-nepali-rupee-playful__fx-hoist, .la-nepali-rupee-playful.la-on .la-nepali-rupee-playful__fx-hoist { animation: la-nepali-rupee-playful-hoist 1.25s both, la-nepali-rupee-playful-show-hoist 1.25s steps(1, end) both; }
.la-nepali-rupee-playful:hover .la-nepali-rupee-playful__fx-hoist-wind, .la-nepali-rupee-playful.la-on .la-nepali-rupee-playful__fx-hoist-wind { animation: la-nepali-rupee-playful-hoist-wind 1.25s both; }
@keyframes la-nepali-rupee-playful-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.8%, 90.4% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.4%, 100% { transform: none; }
}
@keyframes la-nepali-rupee-playful-hide-sign {
  0% { opacity: 1; }
  8.8% { opacity: 0; }
  90.4% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-nepali-rupee-playful-pole {
  0%, 8.8% { transform: scaleY(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18.4% { transform: none; }
  81.6% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4%, 100% { transform: scaleY(.4); }
}
@keyframes la-nepali-rupee-playful-show-pole {
  0% { opacity: 0; }
  8.8% { opacity: 1; }
  90.4% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-nepali-rupee-playful-hoist {
  0%, 15.2% { transform: translateY(13px) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.4% { transform: none; }
  74.4% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.8%, 100% { transform: translateY(13px) scale(.35); }
}
@keyframes la-nepali-rupee-playful-show-hoist {
  0% { opacity: 0; }
  15.2% { opacity: 1; }
  84.8% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-nepali-rupee-playful-hoist-wind {
  0%, 28.8% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: skewY(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.8% { transform: skewY(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  65.6% { transform: skewY(-4deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-nepali-rupee-playful .la-nepali-rupee-playful__sign, .la-nepali-rupee-playful .la-nepali-rupee-playful__fx-pole, .la-nepali-rupee-playful .la-nepali-rupee-playful__fx-hoist, .la-nepali-rupee-playful .la-nepali-rupee-playful__fx-hoist-wind { animation: none !important; } }
`

export function NepaliRupeePlayfulIcon({ size = 24, animate, className, ...props }: NepaliRupeePlayfulIconProps) {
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
      className={`la-nepali-rupee-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-nepali-rupee-playful__sign">
        <path d="m14 20-8-8h4c5.333 0 5.333-8 0-8" />
        <path d="M14 8c4.078 0 5.038 4.678 2.88 6.88" />
        <path d="M6 4h12" />
      </g>
      <path className="la-nepali-rupee-playful__fx-pole" d="M4 2v20.5" />
      <g className="la-nepali-rupee-playful__fx-hoist">
        <path className="la-nepali-rupee-playful__fx-hoist-wind" fill="currentColor" stroke="none" fillRule="evenodd" d="M4 2 20.5 10.5H11.5L21 20H4zM6.4 6.8a2.6 2.6 0 0 0 5 0 3.6 3.6 0 0 1-5 0zM8.9 12.7L9.551 13.829L10.809 13.491L10.471 14.749L11.6 15.4L10.471 16.051L10.809 17.309L9.551 16.971L8.9 18.1L8.249 16.971L6.991 17.309L7.329 16.051L6.2 15.4L7.329 14.749L6.991 13.491L8.249 13.829z" />
      </g>
    </svg>
  )
}

export default NepaliRupeePlayfulIcon
