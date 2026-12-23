import { useId } from 'react'
import type { SVGProps } from 'react'

export interface MirrorRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who is the fairest: the glints slip off the glass, a face with a bob of hair pops up in the vanity mirror,
// smiles, and winks at itself with a sparkle, then ducks out as the glints streak back.
const css = `
.la-mirror-round .la-mirror-round__fx-person, .la-mirror-round .la-mirror-round__fx-hair, .la-mirror-round .la-mirror-round__fx-face, .la-mirror-round .la-mirror-round__fx-wink, .la-mirror-round .la-mirror-round__fx-spark { opacity: 0; }
.la-mirror-round .la-mirror-round__fx-spark { transform-box: fill-box; transform-origin: center; }
.la-mirror-round:hover .la-mirror-round__glint-1, .la-mirror-round.la-on .la-mirror-round__glint-1 { animation: la-mirror-round-glint-1 1.3s both; }
.la-mirror-round:hover .la-mirror-round__glint-2, .la-mirror-round.la-on .la-mirror-round__glint-2 { animation: la-mirror-round-glint-2 1.3s both; }
.la-mirror-round:hover .la-mirror-round__fx-person, .la-mirror-round.la-on .la-mirror-round__fx-person { animation: la-mirror-round-person 1.3s both; }
.la-mirror-round:hover .la-mirror-round__eye, .la-mirror-round.la-on .la-mirror-round__eye { animation: la-mirror-round-eye 1.3s both; }
.la-mirror-round:hover .la-mirror-round__fx-wink, .la-mirror-round.la-on .la-mirror-round__fx-wink { animation: la-mirror-round-wink 1.3s both; }
.la-mirror-round:hover .la-mirror-round__fx-spark, .la-mirror-round.la-on .la-mirror-round__fx-spark { animation: la-mirror-round-spark 1.3s both; }
.la-mirror-round:hover .la-mirror-round__fx-hair, .la-mirror-round.la-on .la-mirror-round__fx-hair { animation: la-mirror-round-shown 1.3s both; }
.la-mirror-round:hover .la-mirror-round__fx-face, .la-mirror-round.la-on .la-mirror-round__fx-face { animation: la-mirror-round-shown 1.3s both; }
@keyframes la-mirror-round-glint-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  7% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  7.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-mirror-round-glint-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  10% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  10.5% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: -1.06; animation-timing-function: steps(1, end); }
  86% { opacity: 1; stroke-dasharray: .1 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-mirror-round-person {
  0% { opacity: 0; transform: translateY(15px); animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; }
  74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  87% { opacity: 1; transform: translateY(15px); animation-timing-function: steps(1, end); }
  87.1% { opacity: 0; transform: translateY(15px); }
  100% { opacity: 0; transform: translateY(15px); }
}
@keyframes la-mirror-round-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-mirror-round-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  50% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-mirror-round-spark {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  51% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59% { opacity: 1; transform: scale(1); }
  66% { opacity: 1; transform: scale(1); animation-timing-function: ease-in; }
  74% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  74.1% { opacity: 0; transform: scale(.1); }
  100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-mirror-round-shown {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.1% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mirror-round .la-mirror-round__glint-1, .la-mirror-round .la-mirror-round__glint-2, .la-mirror-round .la-mirror-round__fx-person, .la-mirror-round .la-mirror-round__eye, .la-mirror-round .la-mirror-round__fx-wink, .la-mirror-round .la-mirror-round__fx-spark, .la-mirror-round .la-mirror-round__fx-hair, .la-mirror-round .la-mirror-round__fx-face { animation: none !important; } }
`

export function MirrorRoundIcon({ size = 24, animate, className, ...props }: MirrorRoundIconProps) {
  const id = `la-mirror-round-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-mirror-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-glass`}><circle cx="12" cy="10" r="7" /></clipPath>
      </defs>
      <path className="la-mirror-round__glint-1" pathLength={1} d="M10 6.6 8.6 8" />
      <path className="la-mirror-round__glint-2" pathLength={1} d="M15 7.5 9.5 13" />
      <g clipPath={`url(#${id}-glass)`}>
        <g className="la-mirror-round__fx-person">
          <path className="la-mirror-round__fx-hair" fill="currentColor" stroke="none" fillRule="evenodd" d="M6.9 14V9.9a5.1 5.1 0 0 1 10.2 0V14a.8.8 0 0 1-.8.8H7.7a.8.8 0 0 1-.8-.8zM8.2 9.6v1.6a3.8 3.8 0 0 0 7.6 0V9.6c-2.4 0-4.2-.6-5.2-2-.4 1.2-1.2 1.8-2.4 2z" />
          <circle className="la-mirror-round__fx-face" cx="10.3" cy="11" r=".85" fill="currentColor" stroke="none" />
          <circle className="la-mirror-round__fx-face la-mirror-round__eye" cx="13.7" cy="11" r=".85" fill="currentColor" stroke="none" />
          <path className="la-mirror-round__fx-wink" strokeWidth={1.1} d="M12.9 11.1h1.6" />
          <path className="la-mirror-round__fx-face" strokeWidth={1.2} d="M10.7 12.9q1.3.9 2.6 0" />
        </g>
      </g>
      <path className="la-mirror-round__fx-spark" fill="currentColor" strokeWidth={0.6} d="M21.4.8q.3 1.9 2.2 2.2-1.9.3-2.2 2.2-.3-1.9-2.2-2.2 1.9-.3 2.2-2.2z" />
      <path d="M12 18v4" />
      <path d="M7 22h10" />
      <circle cx="12" cy="10" r="8" />
    </svg>
  )
}

export default MirrorRoundIcon
