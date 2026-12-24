import { type SVGProps, useId } from 'react'

export interface GlobePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Round the world: the globe leans over and spins, and a plane comes up over the edge, grows as it crosses the front
// and is gone over the horizon on the other side.
// The meridians are true projections: ellipses whose half width is the sine of their longitude, half drawn with a dash.
const css = `
.la-globe-playful .la-globe-playful__fx-globe, .la-globe-playful .la-globe-playful__fx-meridian-1, .la-globe-playful .la-globe-playful__fx-meridian-2, .la-globe-playful .la-globe-playful__fx-meridian-3 { opacity: 0; }
.la-globe-playful .la-globe-playful__axis { transform-box: view-box; transform-origin: 12px 12px; }
.la-globe-playful:hover .la-globe-playful__art, .la-globe-playful.la-on .la-globe-playful__art { animation: la-globe-playful-art 1.15s steps(1, end) both; }
.la-globe-playful:hover .la-globe-playful__fx-globe, .la-globe-playful.la-on .la-globe-playful__fx-globe { animation: la-globe-playful-fx-globe 1.15s steps(1, end) both; }
.la-globe-playful:hover .la-globe-playful__axis, .la-globe-playful.la-on .la-globe-playful__axis { animation: la-globe-playful-tilt 1.15s both; }
.la-globe-playful:hover .la-globe-playful__fx-meridian-1, .la-globe-playful.la-on .la-globe-playful__fx-meridian-1 { animation: la-globe-playful-meridian-1 1.15s linear both; }
.la-globe-playful:hover .la-globe-playful__fx-meridian-2, .la-globe-playful.la-on .la-globe-playful__fx-meridian-2 { animation: la-globe-playful-meridian-2 1.15s linear both; }
.la-globe-playful:hover .la-globe-playful__fx-meridian-3, .la-globe-playful.la-on .la-globe-playful__fx-meridian-3 { animation: la-globe-playful-meridian-3 1.15s linear both; }
@keyframes la-globe-playful-art {
  0% { opacity: 1; }
  2% { opacity: 0; }
  84%, 100% { opacity: 1; }
}
@keyframes la-globe-playful-fx-globe {
  0% { opacity: 0; }
  2% { opacity: 1; }
  84%, 100% { opacity: 0; }
}
@keyframes la-globe-playful-tilt {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  38%, 48% { transform: rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-globe-playful-meridian-1 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  3.48% { opacity: 1; rx: 3.61px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  9.57% { opacity: 1; rx: 1.87px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  14.35% { opacity: 1; rx: 1.67px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  20.87% { opacity: 1; rx: 2.15px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  27.39% { opacity: 1; rx: 3.55px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  36.09% { opacity: 1; rx: 6.63px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  37.83% { opacity: 1; rx: 7.29px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  37.88% { opacity: 0; rx: 7.29px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.82% { opacity: 0; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 7.41px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  65.22% { opacity: 1; rx: 0.59px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 0.07px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.91% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.96% { opacity: 1; rx: 0.1px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  73.48% { opacity: 1; rx: 2.14px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  80.87% { opacity: 1; rx: 3.48px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  89.13% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
@keyframes la-globe-playful-meridian-2 {
  0% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  3.48% { opacity: 1; rx: 4.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  9.57% { opacity: 1; rx: 5.93px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  16.09% { opacity: 1; rx: 6.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  23.04% { opacity: 1; rx: 5.39px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  29.13% { opacity: 1; rx: 3.92px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  34.78% { opacity: 1; rx: 1.64px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 0.06px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  38.21% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  38.26% { opacity: 1; rx: 0.19px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  49.13% { opacity: 1; rx: 6.44px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.87% { opacity: 1; rx: 7.25px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  50.92% { opacity: 0; rx: 7.25px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  66.47% { opacity: 0; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  66.52% { opacity: 1; rx: 7.38px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  76.52% { opacity: 1; rx: 5.13px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  84.78% { opacity: 1; rx: 4.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  100% { opacity: 1; rx: 4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
}
@keyframes la-globe-playful-meridian-3 {
  37.78% { opacity: 0; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  37.83% { opacity: 1; rx: 7.37px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  43.04% { opacity: 1; rx: 4.95px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  50.87% { opacity: 1; rx: 0.11px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.25% { opacity: 1; rx: 0.05px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.25; }
  51.3% { opacity: 1; rx: 0.16px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  57.83% { opacity: 1; rx: 3.96px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  63.48% { opacity: 1; rx: 6.36px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  66.96% { opacity: 1; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
  67.01% { opacity: 0; rx: 7.4px; stroke-dasharray: 0.5 0.5; stroke-dashoffset: -0.75; }
}
.la-globe-playful .la-globe-playful__fx-flight-plane { transform-origin: 0 0; }
.la-globe-playful .la-globe-playful__fx-flight { opacity: 0; }
.la-globe-playful:hover .la-globe-playful__fx-flight-plane, .la-globe-playful.la-on .la-globe-playful__fx-flight-plane { animation: la-globe-playful-fly 1.15s both; }
.la-globe-playful:hover .la-globe-playful__fx-flight, .la-globe-playful.la-on .la-globe-playful__fx-flight { animation: la-globe-playful-flight-show 1.15s both; }
@keyframes la-globe-playful-fly {
  0% { transform: translate(3.6px, 15.74px) rotate(-37.04deg) scale(0.1) translate(-12px, -12px); animation-timing-function: steps(1, end); }
  14.78% { transform: translate(3.6px, 15.74px) rotate(-37.04deg) scale(0.1) translate(-12px, -12px); animation-timing-function: linear; }
  21.84% { transform: translate(3.74px, 14.7px) rotate(-16.83deg) scale(0.25) translate(-12px, -12px); animation-timing-function: linear; }
  28.89% { transform: translate(4.88px, 13.34px) rotate(2.39deg) scale(0.35) translate(-12px, -12px); animation-timing-function: linear; }
  35.94% { transform: translate(6.88px, 11.81px) rotate(11.73deg) scale(0.42) translate(-12px, -12px); animation-timing-function: linear; }
  43% { transform: translate(9.5px, 10.31px) rotate(18.15deg) scale(0.46) translate(-12px, -12px); animation-timing-function: linear; }
  50.05% { transform: translate(12.42px, 9.01px) rotate(23.85deg) scale(0.46) translate(-12px, -12px); animation-timing-function: linear; }
  57.1% { transform: translate(15.29px, 8.07px) rotate(30.27deg) scale(0.42) translate(-12px, -12px); animation-timing-function: linear; }
  64.15% { transform: translate(17.76px, 7.61px) rotate(39.61deg) scale(0.35) translate(-12px, -12px); animation-timing-function: linear; }
  71.21% { transform: translate(19.54px, 7.67px) rotate(58.83deg) scale(0.25) translate(-12px, -12px); animation-timing-function: linear; }
  78.26%, 100% { transform: translate(20.4px, 8.26px) rotate(79.04deg) scale(0.1) translate(-12px, -12px); }
}
@keyframes la-globe-playful-flight-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.78% { opacity: 1; animation-timing-function: steps(1, end); }
  77.83%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-playful .la-globe-playful__fx-flight-plane, .la-globe-playful .la-globe-playful__fx-flight, .la-globe-playful .la-globe-playful__art, .la-globe-playful .la-globe-playful__fx-globe, .la-globe-playful .la-globe-playful__axis, .la-globe-playful .la-globe-playful__fx-meridian-1, .la-globe-playful .la-globe-playful__fx-meridian-2, .la-globe-playful .la-globe-playful__fx-meridian-3 { animation: none !important; } }
`

export function GlobePlayfulIcon({ size = 24, animate, className, ...props }: GlobePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-globe-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-globe-playful-sky-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-globe-playful__fx-flight">
            <path className="la-globe-playful__fx-flight-plane" fill="#000" stroke="#000" strokeWidth={5} d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-globe-playful-sky-${uid})`}>
        <g className="la-globe-playful__art">
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        </g>
        <circle cx="12" cy="12" r="10" />
        <path className="la-globe-playful__axis" d="M2 12h20" />
        <g className="la-globe-playful__fx-globe">
          <g className="la-globe-playful__axis">
            <ellipse className="la-globe-playful__fx-meridian-1" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-playful__fx-meridian-2" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
            <ellipse className="la-globe-playful__fx-meridian-3" cx="12" cy="12" rx="4" ry="10" pathLength={1} />
          </g>
        </g>
      </g>
      <g className="la-globe-playful__fx-flight">
        <path className="la-globe-playful__fx-flight-plane" fill="currentColor" stroke="none" d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </g>
    </svg>
  )
}

export default GlobePlayfulIcon
