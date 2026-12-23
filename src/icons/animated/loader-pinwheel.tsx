import type { SVGProps } from 'react'

export interface LoaderPinwheelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Someone blows on the pinwheel: it whirls up, every other blade filling out solid one after the other as it catches the
// wind, then the blades empty again as it runs down to where it began. Two whole turns, always forward.
const css = `
.la-loader-pinwheel .la-loader-pinwheel__wheel { transform-box: view-box; transform-origin: 12px 12px; }
.la-loader-pinwheel .la-loader-pinwheel__fx-b1 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-loader-pinwheel .la-loader-pinwheel__fx-b2 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-loader-pinwheel .la-loader-pinwheel__fx-b3 { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
.la-loader-pinwheel:hover .la-loader-pinwheel__wheel, .la-loader-pinwheel.la-on .la-loader-pinwheel__wheel { animation: la-loader-pinwheel-wheel 1.2s both; }
.la-loader-pinwheel:hover .la-loader-pinwheel__fx-b1, .la-loader-pinwheel.la-on .la-loader-pinwheel__fx-b1 { animation: la-loader-pinwheel-b1 1.2s both; }
.la-loader-pinwheel:hover .la-loader-pinwheel__fx-b2, .la-loader-pinwheel.la-on .la-loader-pinwheel__fx-b2 { animation: la-loader-pinwheel-b2 1.2s both; }
.la-loader-pinwheel:hover .la-loader-pinwheel__fx-b3, .la-loader-pinwheel.la-on .la-loader-pinwheel__fx-b3 { animation: la-loader-pinwheel-b3 1.2s both; }
@keyframes la-loader-pinwheel-wheel {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, .05, .4, .98); }
  99.17% { transform: rotate(720deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-loader-pinwheel-b1 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  12.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  63.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.17% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  74.25% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-loader-pinwheel-b2 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  70.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.67% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  81.75% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@keyframes la-loader-pinwheel-b3 {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.67% { opacity: 1; transform: none; animation-timing-function: linear; }
  78.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  89.17% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  89.25% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-loader-pinwheel .la-loader-pinwheel__wheel, .la-loader-pinwheel .la-loader-pinwheel__fx-b1, .la-loader-pinwheel .la-loader-pinwheel__fx-b2, .la-loader-pinwheel .la-loader-pinwheel__fx-b3 { animation: none !important; } }
`

export function LoaderPinwheelIcon({ size = 24, animate, className, ...props }: LoaderPinwheelIconProps) {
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
      className={`la-loader-pinwheel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-loader-pinwheel__wheel">
        <path className="la-loader-pinwheel__fx-b1" fill="currentColor" stroke="none" d="M12 12a5 5 0 0 0 5-8.66A10 10 0 0 1 22 12a5 5 0 0 1-10 0z" />
        <path className="la-loader-pinwheel__fx-b2" fill="currentColor" stroke="none" d="M12 12a5 5 0 0 0 5 8.66A10 10 0 0 1 7 20.66 5 5 0 0 1 12 12z" />
        <path className="la-loader-pinwheel__fx-b3" fill="currentColor" stroke="none" d="M12 12a5 5 0 0 0-10 0A10 10 0 0 1 7 3.34 5 5 0 0 1 12 12z" />
        <path d="M17 3.34A5 5 0 1 1 12 12a5 5 0 1 0-5 8.66" />
        <path d="M22 12a5 5 0 0 1-10 0 5 5 0 0 0-10 0" />
        <path d="M7 3.34A5 5 0 1 1 12 12a5 5 0 1 0 5 8.66" />
      </g>
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default LoaderPinwheelIcon
