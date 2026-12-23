import { type SVGProps, useId } from 'react'

export interface ImagesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Next photo: the front picture drops down and slips to the back of the pile, while the one behind comes up round it
// and lands in front, showing its own picture. The pile looks the same again, so each play turns up one more photo.
// The pictures circle round each other, so their outlines never lie on top of each other.
const css = `
.la-images .la-images__fx-frame, .la-images .la-images__fx-ridge, .la-images .la-images__fx-dot, .la-images .la-images__fx-over-a { opacity: 0; }
.la-images:hover .la-images__card, .la-images.la-on .la-images__card,
.la-images:hover .la-images__shade-a, .la-images.la-on .la-images__shade-a { animation: la-images-to-back 1.1s both; }
.la-images:hover .la-images__other, .la-images.la-on .la-images__other,
.la-images:hover .la-images__shade-b, .la-images.la-on .la-images__shade-b { animation: la-images-to-front 1.1s both; }
.la-images:hover .la-images__front, .la-images.la-on .la-images__front { animation: la-images-at-back 1.1s steps(1, end) both; }
.la-images:hover .la-images__edge, .la-images.la-on .la-images__edge { animation: la-images-swap-edge 1.1s steps(1, end) both; }
.la-images:hover .la-images__fx-frame, .la-images.la-on .la-images__fx-frame { animation: la-images-show 1.1s steps(1, end) both; }
.la-images:hover .la-images__fx-over-a, .la-images.la-on .la-images__fx-over-a { animation: la-images-b-in-front 1.1s steps(1, end) both; }
.la-images:hover .la-images__over-b, .la-images.la-on .la-images__over-b { animation: la-images-a-in-front 1.1s steps(1, end) both; }
.la-images:hover .la-images__scene, .la-images.la-on .la-images__scene { animation: la-images-scene-off 1.1s steps(1, end) both; }
.la-images:hover .la-images__fx-ridge, .la-images.la-on .la-images__fx-ridge,
.la-images:hover .la-images__fx-dot, .la-images.la-on .la-images__fx-dot { animation: la-images-scene-on 1.1s steps(1, end) both; }
@keyframes la-images-to-back {
  0% { transform: none; animation-timing-function: linear; }
  3% { transform: none; animation-timing-function: linear; }
  4.8% { transform: translate(0px, 0.01px); animation-timing-function: linear; }
  6.6% { transform: translate(0px, 0.04px); animation-timing-function: linear; }
  8.4% { transform: translate(0px, 0.09px); animation-timing-function: linear; }
  10.2% { transform: translate(0px, 0.16px); animation-timing-function: linear; }
  12.0% { transform: translate(0px, 0.26px); animation-timing-function: linear; }
  13.8% { transform: translate(0px, 0.39px); animation-timing-function: linear; }
  15.6% { transform: translate(0px, 0.54px); animation-timing-function: linear; }
  17.4% { transform: translate(0px, 0.71px); animation-timing-function: linear; }
  19.2% { transform: translate(0px, 0.91px); animation-timing-function: linear; }
  21.0% { transform: translate(0px, 1px); animation-timing-function: linear; }
  22.8% { transform: translate(0px, 1px); animation-timing-function: linear; }
  24.7% { transform: translate(0px, 2.28px); animation-timing-function: linear; }
  26.5% { transform: translate(0px, 2.28px); animation-timing-function: linear; }
  28.3% { transform: translate(0px, 2.28px); animation-timing-function: linear; }
  30.1% { transform: translate(0px, 2.51px); animation-timing-function: linear; }
  31.9% { transform: translate(0px, 2.83px); animation-timing-function: linear; }
  33.7% { transform: translate(-0.04px, 3.15px); animation-timing-function: linear; }
  35.5% { transform: translate(-0.11px, 3.47px); animation-timing-function: linear; }
  37.3% { transform: translate(-0.23px, 3.72px); animation-timing-function: linear; }
  39.1% { transform: translate(-0.39px, 3.72px); animation-timing-function: linear; }
  40.9% { transform: translate(-0.57px, 5px); animation-timing-function: linear; }
  42.7% { transform: translate(-0.79px, 5px); animation-timing-function: linear; }
  44.5% { transform: translate(-1px, 5px); animation-timing-function: linear; }
  46.3% { transform: translate(-1px, 5.21px); animation-timing-function: linear; }
  48.1% { transform: translate(-1px, 5.43px); animation-timing-function: linear; }
  49.9% { transform: translate(-2.28px, 5.61px); animation-timing-function: linear; }
  51.7% { transform: translate(-2.28px, 5.77px); animation-timing-function: linear; }
  53.5% { transform: translate(-2.53px, 5.89px); animation-timing-function: linear; }
  55.3% { transform: translate(-2.85px, 5.96px); animation-timing-function: linear; }
  57.1% { transform: translate(-3.17px, 6px); animation-timing-function: linear; }
  58.9% { transform: translate(-3.49px, 6px); animation-timing-function: linear; }
  60.7% { transform: translate(-3.72px, 6px); animation-timing-function: linear; }
  62.5% { transform: translate(-3.72px, 6px); animation-timing-function: linear; }
  64.3% { transform: translate(-3.72px, 6px); animation-timing-function: linear; }
  66.2% { transform: translate(-5px, 6px); animation-timing-function: linear; }
  68.0% { transform: translate(-5px, 6px); animation-timing-function: linear; }
  69.8% { transform: translate(-5.09px, 6px); animation-timing-function: linear; }
  71.6% { transform: translate(-5.29px, 6px); animation-timing-function: linear; }
  73.4% { transform: translate(-5.46px, 6px); animation-timing-function: linear; }
  75.2% { transform: translate(-5.61px, 6px); animation-timing-function: linear; }
  77.0% { transform: translate(-5.74px, 6px); animation-timing-function: linear; }
  78.8% { transform: translate(-5.84px, 6px); animation-timing-function: linear; }
  80.6% { transform: translate(-5.91px, 6px); animation-timing-function: linear; }
  82.4% { transform: translate(-5.96px, 6px); animation-timing-function: linear; }
  84.2% { transform: translate(-5.99px, 6px); animation-timing-function: linear; }
  86.0%, 99.9% { transform: translate(-6px, 6px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-images-to-front {
  0% { transform: translate(-6px, 6px); animation-timing-function: linear; }
  3% { transform: translate(-6px, 6px); animation-timing-function: linear; }
  4.8% { transform: translate(-6px, 5.99px); animation-timing-function: linear; }
  6.6% { transform: translate(-6px, 5.96px); animation-timing-function: linear; }
  8.4% { transform: translate(-6px, 5.91px); animation-timing-function: linear; }
  10.2% { transform: translate(-6px, 5.84px); animation-timing-function: linear; }
  12.0% { transform: translate(-6px, 5.74px); animation-timing-function: linear; }
  13.8% { transform: translate(-6px, 5.61px); animation-timing-function: linear; }
  15.6% { transform: translate(-6px, 5.46px); animation-timing-function: linear; }
  17.4% { transform: translate(-6px, 5.29px); animation-timing-function: linear; }
  19.2% { transform: translate(-6px, 5.09px); animation-timing-function: linear; }
  21.0% { transform: translate(-6px, 5px); animation-timing-function: linear; }
  22.8% { transform: translate(-6px, 5px); animation-timing-function: linear; }
  24.7% { transform: translate(-6px, 3.72px); animation-timing-function: linear; }
  26.5% { transform: translate(-6px, 3.72px); animation-timing-function: linear; }
  28.3% { transform: translate(-6px, 3.72px); animation-timing-function: linear; }
  30.1% { transform: translate(-6px, 3.49px); animation-timing-function: linear; }
  31.9% { transform: translate(-6px, 3.17px); animation-timing-function: linear; }
  33.7% { transform: translate(-5.96px, 2.85px); animation-timing-function: linear; }
  35.5% { transform: translate(-5.89px, 2.53px); animation-timing-function: linear; }
  37.3% { transform: translate(-5.77px, 2.28px); animation-timing-function: linear; }
  39.1% { transform: translate(-5.61px, 2.28px); animation-timing-function: linear; }
  40.9% { transform: translate(-5.43px, 1px); animation-timing-function: linear; }
  42.7% { transform: translate(-5.21px, 1px); animation-timing-function: linear; }
  44.5% { transform: translate(-5px, 1px); animation-timing-function: linear; }
  46.3% { transform: translate(-5px, 0.79px); animation-timing-function: linear; }
  48.1% { transform: translate(-5px, 0.57px); animation-timing-function: linear; }
  49.9% { transform: translate(-3.72px, 0.39px); animation-timing-function: linear; }
  51.7% { transform: translate(-3.72px, 0.23px); animation-timing-function: linear; }
  53.5% { transform: translate(-3.47px, 0.11px); animation-timing-function: linear; }
  55.3% { transform: translate(-3.15px, 0.04px); animation-timing-function: linear; }
  57.1% { transform: translate(-2.83px, 0px); animation-timing-function: linear; }
  58.9% { transform: translate(-2.51px, 0px); animation-timing-function: linear; }
  60.7% { transform: translate(-2.28px, 0px); animation-timing-function: linear; }
  62.5% { transform: translate(-2.28px, 0px); animation-timing-function: linear; }
  64.3% { transform: translate(-2.28px, 0px); animation-timing-function: linear; }
  66.2% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  68.0% { transform: translate(-1px, 0px); animation-timing-function: linear; }
  69.8% { transform: translate(-0.91px, 0px); animation-timing-function: linear; }
  71.6% { transform: translate(-0.71px, 0px); animation-timing-function: linear; }
  73.4% { transform: translate(-0.54px, 0px); animation-timing-function: linear; }
  75.2% { transform: translate(-0.39px, 0px); animation-timing-function: linear; }
  77.0% { transform: translate(-0.26px, 0px); animation-timing-function: linear; }
  78.8% { transform: translate(-0.16px, 0px); animation-timing-function: linear; }
  80.6% { transform: translate(-0.09px, 0px); animation-timing-function: linear; }
  82.4% { transform: translate(-0.04px, 0px); animation-timing-function: linear; }
  84.2% { transform: translate(-0.01px, 0px); animation-timing-function: linear; }
  86.0%, 100% { transform: none; }
}
@keyframes la-images-at-back {
  0% { opacity: 1; }
  84%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-images-swap-edge {
  0% { opacity: 1; }
  3% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-images-show {
  0% { opacity: 0; }
  3%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-images-b-in-front {
  0% { opacity: 0; }
  44.5%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-images-a-in-front {
  0% { opacity: 1; }
  44.5%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-images-scene-off {
  0% { opacity: 1; }
  45%, 99.9% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-images-scene-on {
  0% { opacity: 0; }
  32%, 99.9% { opacity: 1; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-images .la-images__card, .la-images .la-images__shade-a, .la-images .la-images__other, .la-images .la-images__shade-b, .la-images .la-images__front, .la-images .la-images__edge, .la-images .la-images__fx-frame, .la-images .la-images__fx-over-a, .la-images .la-images__over-b, .la-images .la-images__scene, .la-images .la-images__fx-ridge, .la-images .la-images__fx-dot { animation: none !important; } }
`

export function ImagesIcon({ size = 24, animate, className, ...props }: ImagesIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontId = `la-images-front-${uid}`
  const backId = `la-images-back-${uid}`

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
      className={`la-images${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* each picture hides the part of the other that is behind it; which one is in front changes halfway */}
        <mask id={frontId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-images__fx-over-a">
            <rect className="la-images__shade-b" x="8" y="2" width="14" height="14" rx="2" fill="black" stroke="black" strokeWidth="6" />
          </g>
        </mask>
        <mask id={backId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g className="la-images__over-b">
            <rect className="la-images__shade-a" x="8" y="2" width="14" height="14" rx="2" fill="black" stroke="black" strokeWidth="6" />
          </g>
        </mask>
      </defs>
      <path className="la-images__edge" d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
      {/* the whole picture behind, shown only while the two change places */}
      <g mask={`url(#${backId})`}>
        <g className="la-images__other">
          <rect className="la-images__fx-frame" x="8" y="2" width="14" height="14" rx="2" />
          <path className="la-images__fx-ridge" d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
          <circle className="la-images__fx-dot" cx="13" cy="7" r="1" fill="currentColor" />
        </g>
      </g>
      <g className="la-images__front" mask={`url(#${frontId})`}>
        <g className="la-images__card">
          <rect x="8" y="2" width="14" height="14" rx="2" />
          <g className="la-images__scene">
            <path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16" />
            <circle cx="13" cy="7" r="1" fill="currentColor" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ImagesIcon
