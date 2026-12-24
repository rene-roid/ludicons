import { type SVGProps, useId } from 'react'

export interface TrophyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Champions: the cup fills up, a star is punched out of it in white and shines for a moment, and the cup drains
// away again, taking the star with it.
const css = `
.la-trophy .la-trophy__fx-gold { opacity: 0; }
.la-trophy .la-trophy__fx-star { transform-box: view-box; transform-origin: 12px 8.3px; transform: scale(0); }
.la-trophy:hover .la-trophy__all, .la-trophy.la-on .la-trophy__all { animation: la-trophy-all 1.05s both; }
.la-trophy:hover .la-trophy__fx-gold, .la-trophy.la-on .la-trophy__fx-gold { animation: la-trophy-gold 1.05s steps(1, end) both; }
.la-trophy:hover .la-trophy__level, .la-trophy.la-on .la-trophy__level { animation: la-trophy-level 1.05s both; }
.la-trophy:hover .la-trophy__fx-star, .la-trophy.la-on .la-trophy__fx-star { animation: la-trophy-star 1.05s both; }
@keyframes la-trophy-all {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: translateY(-1px); }
  73.33% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.67% { transform: none; }
  100% { transform: none; }
}
@keyframes la-trophy-gold {
  0% { opacity: 0; }
  5% { opacity: 1; }
  93.33% { opacity: 0; }
}
@keyframes la-trophy-level {
  0% { transform: translateY(15px); }
  5% { transform: translateY(15px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  29.17% { transform: none; }
  71.67% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.5% { transform: translateY(15px); }
  99.67% { transform: translateY(15px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-trophy-star {
  0% { transform: rotate(-72deg) scale(0); }
  32.42% { transform: rotate(-72deg) scale(0); }
  32.5% { transform: rotate(-72deg) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { transform: none; }
  93.25% { transform: none; animation-timing-function: steps(1, end); }
  93.33% { transform: scale(0); }
  100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-trophy .la-trophy__all, .la-trophy .la-trophy__fx-gold, .la-trophy .la-trophy__level, .la-trophy .la-trophy__fx-star { animation: none !important; } }
`

export function TrophyIcon({ size = 24, animate, className, ...props }: TrophyIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-trophy-cut-${uid}`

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
      className={`la-trophy${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-trophy__level" x="0" y="1" width="24" height="15" fill="#fff" stroke="none" />
          <path className="la-trophy__fx-star" fill="#000" stroke="#000" strokeWidth={0.8} d="M12 4.3l1.18 2.38 2.62.38-1.9 1.85.45 2.61L12 10.29l-2.35 1.23.45-2.61-1.9-1.85 2.62-.38z" />
        </mask>
      </defs>
      <g className="la-trophy__all">
        <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />
        <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />
        <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />
        <path d="M4 22h16" />
        <g mask={`url(#${cutId})`}>
          <path className="la-trophy__fx-gold" fill="currentColor" stroke="none" d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
        </g>
        <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />
        <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />
      </g>
    </svg>
  )
}

export default TrophyIcon
