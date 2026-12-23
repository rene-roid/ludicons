import { useId } from 'react'
import type { SVGProps } from 'react'

export interface MirrorRectangularIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking sharp: the glints slip off the glass and someone steps into the mirror, drops a hat on their head, winks
// at themselves, and walks off again as the glints streak back.
const css = `
.la-mirror-rectangular .la-mirror-rectangular__fx-person, .la-mirror-rectangular .la-mirror-rectangular__fx-body, .la-mirror-rectangular .la-mirror-rectangular__fx-head, .la-mirror-rectangular .la-mirror-rectangular__fx-face, .la-mirror-rectangular .la-mirror-rectangular__fx-wink, .la-mirror-rectangular .la-mirror-rectangular__fx-hat { opacity: 0; }
.la-mirror-rectangular:hover .la-mirror-rectangular__glint-1, .la-mirror-rectangular.la-on .la-mirror-rectangular__glint-1 { animation: la-mirror-rectangular-glint-1 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__glint-2, .la-mirror-rectangular.la-on .la-mirror-rectangular__glint-2 { animation: la-mirror-rectangular-glint-2 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-person, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-person { animation: la-mirror-rectangular-person 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-hat, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-hat { animation: la-mirror-rectangular-hat 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__nod, .la-mirror-rectangular.la-on .la-mirror-rectangular__nod { animation: la-mirror-rectangular-nod 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__eye, .la-mirror-rectangular.la-on .la-mirror-rectangular__eye { animation: la-mirror-rectangular-eye 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-wink, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-wink { animation: la-mirror-rectangular-wink 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-body, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-body { animation: la-mirror-rectangular-shown 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-head, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-head { animation: la-mirror-rectangular-shown 1.3s both; }
.la-mirror-rectangular:hover .la-mirror-rectangular__fx-face, .la-mirror-rectangular.la-on .la-mirror-rectangular__fx-face { animation: la-mirror-rectangular-shown 1.3s both; }
@keyframes la-mirror-rectangular-glint-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  7% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-mirror-rectangular-glint-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  10% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  10.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-mirror-rectangular-person {
  0% { opacity: 0; transform: translateY(19px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; }
  74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: translateY(19px); animation-timing-function: steps(1, end); }
  87.1% { opacity: 0; transform: translateY(19px); }
  100% { opacity: 0; transform: translateY(19px); }
}
@keyframes la-mirror-rectangular-hat {
  0% { opacity: 0; transform: translateY(-7px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateY(-7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  41% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-mirror-rectangular-nod {
  0% { transform: none; }
  41% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54% { transform: none; }
  100% { transform: none; }
}
@keyframes la-mirror-rectangular-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-mirror-rectangular-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-mirror-rectangular-shown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mirror-rectangular .la-mirror-rectangular__glint-1, .la-mirror-rectangular .la-mirror-rectangular__glint-2, .la-mirror-rectangular .la-mirror-rectangular__fx-person, .la-mirror-rectangular .la-mirror-rectangular__fx-hat, .la-mirror-rectangular .la-mirror-rectangular__nod, .la-mirror-rectangular .la-mirror-rectangular__eye, .la-mirror-rectangular .la-mirror-rectangular__fx-wink, .la-mirror-rectangular .la-mirror-rectangular__fx-body, .la-mirror-rectangular .la-mirror-rectangular__fx-head, .la-mirror-rectangular .la-mirror-rectangular__fx-face { animation: none !important; } }
`

export function MirrorRectangularIcon({ size = 24, animate, className, ...props }: MirrorRectangularIconProps) {
  const id = `la-mirror-rectangular-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-mirror-rectangular${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><rect x="5" y="3" width="14" height="18" /></clipPath>
      </defs>
      <path className="la-mirror-rectangular__glint-1" pathLength={1} d="M11 6 8 9" />
      <path className="la-mirror-rectangular__glint-2" pathLength={1} d="m16 7-8 8" />
      <g clipPath={`url(#${id}-glass)`}>
        <g className="la-mirror-rectangular__fx-person">
          <path className="la-mirror-rectangular__fx-body" fill="currentColor" stroke="none" d="M4.6 22.5c0-3.4 2.6-5 5-5h4.8c2.4 0 5 1.6 5 5z" />
          <g className="la-mirror-rectangular__nod">
            <circle className="la-mirror-rectangular__fx-head" cx="12" cy="11.4" r="4" strokeWidth={1.6} />
            <circle className="la-mirror-rectangular__fx-face" cx="10.4" cy="11.4" r=".9" fill="currentColor" stroke="none" />
            <circle className="la-mirror-rectangular__fx-face la-mirror-rectangular__eye" cx="13.6" cy="11.4" r=".9" fill="currentColor" stroke="none" />
            <path className="la-mirror-rectangular__fx-wink" strokeWidth={1.1} d="M12.8 11.5h1.6" />
            <path className="la-mirror-rectangular__fx-face" strokeWidth={1.3} d="M10.5 13.3q1.5 1.1 3 0" />
            <path className="la-mirror-rectangular__fx-hat" fill="currentColor" strokeWidth={1} d="M7.2 9.2h9.6M9.3 8.9V5h5.4v3.9z" />
          </g>
        </g>
      </g>
      <rect x="4" y="2" width="16" height="20" rx="2" />
    </svg>
  )
}

export default MirrorRectangularIcon
