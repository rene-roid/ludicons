import type { SVGProps } from 'react'

export interface PencilOffPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No drawing: the slash pulls back and the pencil heals and starts on the same face as pencil, dot, dot, half a smile;
// then the slash strikes, knocks it out of the hand and cuts it, and the face is gone.
const css = `
.la-pencil-off-playful .la-pencil-off-playful__pencil { transform-box: view-box; transform-origin: 2.6px 21.4px; }
.la-pencil-off-playful .la-pencil-off-playful__fx-whole, .la-pencil-off-playful .la-pencil-off-playful__fx-eye-1, .la-pencil-off-playful .la-pencil-off-playful__fx-eye-2, .la-pencil-off-playful .la-pencil-off-playful__fx-smile { opacity: 0; }
.la-pencil-off-playful:hover .la-pencil-off-playful__all, .la-pencil-off-playful.la-on .la-pencil-off-playful__all { animation: la-pencil-off-playful-all 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__slash, .la-pencil-off-playful.la-on .la-pencil-off-playful__slash { animation: la-pencil-off-playful-slash 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__cut, .la-pencil-off-playful.la-on .la-pencil-off-playful__cut { animation: la-pencil-off-playful-cut 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__fx-whole, .la-pencil-off-playful.la-on .la-pencil-off-playful__fx-whole { animation: la-pencil-off-playful-whole 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__pencil, .la-pencil-off-playful.la-on .la-pencil-off-playful__pencil { animation: la-pencil-off-playful-pencil 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__fx-eye-1, .la-pencil-off-playful.la-on .la-pencil-off-playful__fx-eye-1 { animation: la-pencil-off-playful-eye-1 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__fx-eye-2, .la-pencil-off-playful.la-on .la-pencil-off-playful__fx-eye-2 { animation: la-pencil-off-playful-eye-2 1.1s both; }
.la-pencil-off-playful:hover .la-pencil-off-playful__fx-smile, .la-pencil-off-playful.la-on .la-pencil-off-playful__fx-smile { animation: la-pencil-off-playful-smile 1.1s both; }
@keyframes la-pencil-off-playful-all {
  0% { transform: none; }
  61.8% { transform: none; animation-timing-function: steps(1, end); }
  62.7% { transform: translate(1px, 1px); animation-timing-function: steps(1, end); }
  70% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.4% { transform: none; }
  100% { transform: none; }
}
@keyframes la-pencil-off-playful-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  13.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  14.5% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  54.5% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  61.8% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-pencil-off-playful-cut {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.9% { opacity: 0; animation-timing-function: steps(1, end); }
  61.8% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-pencil-off-playful-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.9% { opacity: 1; animation-timing-function: steps(1, end); }
  61.8% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-pencil-off-playful-pencil {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  10.9% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  13.1% { transform: translate(0.21px, -0.92px) rotate(0.3deg) scale(0.958); stroke-width: 2.09px; animation-timing-function: linear; }
  15.3% { transform: translate(0.7px, -3.1px) rotate(1.1deg) scale(0.859); stroke-width: 2.33px; animation-timing-function: linear; }
  17.5% { transform: translate(1.3px, -5.7px) rotate(1.9deg) scale(0.741); stroke-width: 2.7px; animation-timing-function: linear; }
  19.6% { transform: translate(1.79px, -7.88px) rotate(2.7deg) scale(0.642); stroke-width: 3.12px; animation-timing-function: linear; }
  21.8% { transform: translate(2px, -8.8px) rotate(3deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.3% { transform: translate(2px, -6.2px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  28.8% { transform: translate(4px, -8.13px) rotate(-2.7deg) scale(0.591); stroke-width: 3.38px; animation-timing-function: linear; }
  30.3% { transform: translate(6px, -9px) rotate(-0.3deg) scale(0.567); stroke-width: 3.53px; animation-timing-function: linear; }
  31.8% { transform: translate(8px, -8.8px) rotate(2deg) scale(0.598); stroke-width: 3.34px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.3% { transform: translate(8px, -6.2px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  38.5% { transform: translate(5.47px, -6.52px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  39.7% { transform: translate(2.93px, -5.96px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  40.9% { transform: translate(0.4px, -4.5px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  43.3% { transform: translate(0.48px, -4.09px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  45.7% { transform: translate(0.81px, -3.11px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  48.1% { transform: translate(1.55px, -1.99px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  50.5% { transform: translate(2.7px, -1.1px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  52.8% { transform: translate(4.05px, -0.62px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  55.2% { transform: translate(5.29px, -0.53px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  57.6% { transform: translate(6.17px, -0.66px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  60% { transform: translate(6.49px, -0.75px) rotate(-5deg) scale(0.6); stroke-width: 3.33px; animation-timing-function: linear; }
  61.8% { transform: none; stroke-width: 2px; }
  100% { transform: none; stroke-width: 2px; }
}
@keyframes la-pencil-off-playful-eye-1 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  21.8% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.3% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.8% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-off-playful-eye-2 {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  31.8% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  37.3% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.8% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-pencil-off-playful-smile {
  0% { opacity: 0; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  40.9% { opacity: 1; stroke-dasharray: .02 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  43.3% { opacity: 1; stroke-dasharray: 0.028 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  45.7% { opacity: 1; stroke-dasharray: 0.102 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  48.1% { opacity: 1; stroke-dasharray: 0.206 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  50.5% { opacity: 1; stroke-dasharray: 0.326 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  52.8% { opacity: 1; stroke-dasharray: 0.445 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  55.2% { opacity: 1; stroke-dasharray: 0.549 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  57.6% { opacity: 1; stroke-dasharray: 0.623 3; stroke-dashoffset: 0; animation-timing-function: linear; }
  60% { opacity: 1; stroke-dasharray: 0.651 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.8% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-pencil-off-playful .la-pencil-off-playful__all, .la-pencil-off-playful .la-pencil-off-playful__slash, .la-pencil-off-playful .la-pencil-off-playful__cut, .la-pencil-off-playful .la-pencil-off-playful__fx-whole, .la-pencil-off-playful .la-pencil-off-playful__pencil, .la-pencil-off-playful .la-pencil-off-playful__fx-eye-1, .la-pencil-off-playful .la-pencil-off-playful__fx-eye-2, .la-pencil-off-playful .la-pencil-off-playful__fx-smile { animation: none !important; } }
`

export function PencilOffPlayfulIcon({ size = 24, animate, className, ...props }: PencilOffPlayfulIconProps) {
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
      className={`la-pencil-off-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-pencil-off-playful__all">
        <g className="la-pencil-off-playful__cut">
          <path d="m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" />
          <path d="m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" />
        </g>
        {/* the face and the uncut pencil, shown only while the slash is away */}
        <path className="la-pencil-off-playful__fx-eye-1" pathLength={1} d="M4.6 12.6v2.6" />
        <path className="la-pencil-off-playful__fx-eye-2" pathLength={1} d="M10.6 12.6v2.6" />
        <path className="la-pencil-off-playful__fx-smile" pathLength={1} d="M3 16.9C3.8 22.2 11.4 22.2 12.2 16.9" />
        <g className="la-pencil-off-playful__pencil">
          <path className="la-pencil-off-playful__fx-whole" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
          <path d="m15 5 4 4" />
        </g>
        <path className="la-pencil-off-playful__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default PencilOffPlayfulIcon
