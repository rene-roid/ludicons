import { type SVGProps, useId } from 'react'

export interface SquareUserRoundPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Photo booth: a smile appears, hold it, and the flash goes off, the whole picture turning into its negative for an
// instant; quick, another one: they tip their head, wink and laugh out loud, flash! Then the blank portrait is back.
const css = `
.la-square-user-round-playful .la-square-user-round-playful__bust { transform-box: view-box; transform-origin: 12px 20px; }
.la-square-user-round-playful .la-square-user-round-playful__fx-smile { opacity: 0; }
.la-square-user-round-playful .la-square-user-round-playful__fx-wink { opacity: 0; }
.la-square-user-round-playful .la-square-user-round-playful__fx-flash { opacity: 0; }
.la-square-user-round-playful:hover .la-square-user-round-playful__bust, .la-square-user-round-playful.la-on .la-square-user-round-playful__bust { animation: la-square-user-round-playful-pose 1.35s both; }
.la-square-user-round-playful:hover .la-square-user-round-playful__fx-smile, .la-square-user-round-playful.la-on .la-square-user-round-playful__fx-smile { animation: la-square-user-round-playful-smile-show 1.35s both; }
.la-square-user-round-playful:hover .la-square-user-round-playful__fx-wink, .la-square-user-round-playful.la-on .la-square-user-round-playful__fx-wink { animation: la-square-user-round-playful-wink-show 1.35s both; }
.la-square-user-round-playful:hover .la-square-user-round-playful__fx-flash, .la-square-user-round-playful.la-on .la-square-user-round-playful__fx-flash { animation: la-square-user-round-playful-flash-show 1.35s both; }
@keyframes la-square-user-round-playful-pose {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  8.89% { transform: translate(0px, -0.6px); animation-timing-function: linear; }
  31.85% { transform: translate(0px, -0.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.22% { transform: translate(-0.6px, 0px) rotate(-9deg); animation-timing-function: linear; }
  71.11% { transform: translate(-0.6px, 0px) rotate(-9deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.41%, 100% { transform: none; }
}
@keyframes la-square-user-round-playful-smile-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  8.15% { opacity: 1; animation-timing-function: steps(1, end); }
  35.56%, 100% { opacity: 0; }
}
@keyframes la-square-user-round-playful-wink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.56% { opacity: 1; animation-timing-function: steps(1, end); }
  74.07%, 100% { opacity: 0; }
}
@keyframes la-square-user-round-playful-flash-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.26% { opacity: 1; animation-timing-function: steps(1, end); }
  29.63% { opacity: 0; animation-timing-function: steps(1, end); }
  51.85% { opacity: 1; animation-timing-function: steps(1, end); }
  62.22%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-square-user-round-playful .la-square-user-round-playful__bust, .la-square-user-round-playful .la-square-user-round-playful__fx-smile, .la-square-user-round-playful .la-square-user-round-playful__fx-wink, .la-square-user-round-playful .la-square-user-round-playful__fx-flash { animation: none !important; } }
`

export function SquareUserRoundPlayfulIcon({ size = 24, animate, className, ...props }: SquareUserRoundPlayfulIconProps) {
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
      className={`la-square-user-round-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-user-round-playful-light-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect width="18" height="18" x="3" y="3" rx="2" fill="#fff" stroke="none" />
          <rect className="la-square-user-round-playful__fx-flash" width="20" height="20" x="2" y="2" rx="3" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-square-user-round-playful-negative-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-square-user-round-playful__bust" stroke="#000">
            <path d="M18 21a6 6 0 0 0-12 0" />
            <circle cx="12" cy="11" r="4" />
            <g className="la-square-user-round-playful__fx-smile">
              <path className="la-square-user-round-playful__fx-smile-eyes" strokeWidth={1.6} d="M10.7 10.4h.01M13.3 10.4h.01" />
              <path className="la-square-user-round-playful__fx-smile-mouth" strokeWidth={1.3} d="M10.5 12.1q1.5 1.5 3 0" />
            </g>
            <g className="la-square-user-round-playful__fx-wink">
              <path className="la-square-user-round-playful__fx-wink-eyes" strokeWidth={1.3} d="M13.2 10.4h.01M10 10.3h1.2" />
              <path className="la-square-user-round-playful__fx-wink-mouth" fill="#000" strokeWidth={.8} d="M10.6 11.8h2.8a1.4 1.5 0 0 1-2.8 0z" />
            </g>
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-square-user-round-playful-light-${uid})`}>
        <g className="la-square-user-round-playful__bust">
          <path d="M18 21a6 6 0 0 0-12 0" />
          <circle cx="12" cy="11" r="4" />
          <g className="la-square-user-round-playful__fx-smile">
            <path className="la-square-user-round-playful__fx-smile-eyes" strokeWidth={1.6} d="M10.7 10.4h.01M13.3 10.4h.01" />
            <path className="la-square-user-round-playful__fx-smile-mouth" strokeWidth={1.3} d="M10.5 12.1q1.5 1.5 3 0" />
          </g>
          <g className="la-square-user-round-playful__fx-wink">
            <path className="la-square-user-round-playful__fx-wink-eyes" strokeWidth={1.3} d="M13.2 10.4h.01M10 10.3h1.2" />
            <path className="la-square-user-round-playful__fx-wink-mouth" fill="currentColor" strokeWidth={.8} d="M10.6 11.8h2.8a1.4 1.5 0 0 1-2.8 0z" />
          </g>
        </g>
      </g>
      <g mask={`url(#la-square-user-round-playful-negative-${uid})`}>
        <rect className="la-square-user-round-playful__fx-flash" width="18" height="18" x="3" y="3" rx="2" fill="currentColor" stroke="none" />
      </g>
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareUserRoundPlayfulIcon
