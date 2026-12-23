import { type SVGProps, useId } from 'react'

export interface TrophyIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Champions: the cup fills up with gold, a star is punched into it and confetti bursts out of its mouth, flutters and
// falls; then the gold drains away again.
const css = `
.la-trophy { overflow: visible; }
.la-trophy .la-trophy__fx-gold { opacity: 0; }
.la-trophy .la-trophy__fx-star { transform-box: view-box; transform-origin: 12px 8.3px; transform: scale(0); }
.la-trophy .la-trophy__fx-bit-1, .la-trophy .la-trophy__fx-bit-2, .la-trophy .la-trophy__fx-bit-3, .la-trophy .la-trophy__fx-bit-4, .la-trophy .la-trophy__fx-bit-5 { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-trophy:hover .la-trophy__all, .la-trophy.la-on .la-trophy__all { animation: la-trophy-all 1.2s both; }
.la-trophy:hover .la-trophy__fx-gold, .la-trophy.la-on .la-trophy__fx-gold { animation: la-trophy-gold 1.2s steps(1, end) both; }
.la-trophy:hover .la-trophy__level, .la-trophy.la-on .la-trophy__level { animation: la-trophy-level 1.2s both; }
.la-trophy:hover .la-trophy__fx-star, .la-trophy.la-on .la-trophy__fx-star { animation: la-trophy-star 1.2s both; }
.la-trophy:hover .la-trophy__fx-bit-1, .la-trophy.la-on .la-trophy__fx-bit-1 { animation: la-trophy-bit1 1.2s both; }
.la-trophy:hover .la-trophy__fx-bit-2, .la-trophy.la-on .la-trophy__fx-bit-2 { animation: la-trophy-bit2 1.2s both; }
.la-trophy:hover .la-trophy__fx-bit-3, .la-trophy.la-on .la-trophy__fx-bit-3 { animation: la-trophy-bit3 1.2s both; }
.la-trophy:hover .la-trophy__fx-bit-4, .la-trophy.la-on .la-trophy__fx-bit-4 { animation: la-trophy-bit4 1.2s both; }
.la-trophy:hover .la-trophy__fx-bit-5, .la-trophy.la-on .la-trophy__fx-bit-5 { animation: la-trophy-bit5 1.2s both; }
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
@keyframes la-trophy-bit1 {
  0% { opacity: 0; transform: translate(0px, 2px); }
  32.42% { opacity: 0; transform: translate(-2.6999999999999997px, 0.5px); }
  32.5% { opacity: 1; transform: translate(-2.6999999999999997px, 0.5px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  51.67% { opacity: 1; transform: translate(-9px, -5.5px) rotate(120deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  75% { opacity: 1; transform: translate(-10.080000000000002px, 0px) rotate(200deg) scale(.4); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 2px); }
  100% { opacity: 0; transform: translate(0px, 2px); }
}
@keyframes la-trophy-bit2 {
  0% { opacity: 0; transform: translate(0px, 2px); }
  32.42% { opacity: 0; transform: translate(-1.38px, 0.5px); }
  32.5% { opacity: 1; transform: translate(-1.38px, 0.5px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  51.67% { opacity: 1; transform: translate(-4.6px, -8px) rotate(-144deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  78.33% { opacity: 1; transform: translate(-5.152px, -2.5px) rotate(-240deg) scale(.4); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 2px); }
  100% { opacity: 0; transform: translate(0px, 2px); }
}
@keyframes la-trophy-bit3 {
  0% { opacity: 0; transform: translate(0px, 2px); }
  32.42% { opacity: 0; transform: translate(0px, 0.5px); }
  32.5% { opacity: 1; transform: translate(0px, 0.5px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  51.67% { opacity: 1; transform: translate(0px, -9px) rotate(96deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  75% { opacity: 1; transform: translate(0px, -3.5px) rotate(160deg) scale(.4); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 2px); }
  100% { opacity: 0; transform: translate(0px, 2px); }
}
@keyframes la-trophy-bit4 {
  0% { opacity: 0; transform: translate(0px, 2px); }
  32.42% { opacity: 0; transform: translate(1.38px, 0.5px); }
  32.5% { opacity: 1; transform: translate(1.38px, 0.5px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  51.67% { opacity: 1; transform: translate(4.6px, -7.6px) rotate(156deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  78.33% { opacity: 1; transform: translate(5.152px, -2.0999999999999996px) rotate(260deg) scale(.4); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 2px); }
  100% { opacity: 0; transform: translate(0px, 2px); }
}
@keyframes la-trophy-bit5 {
  0% { opacity: 0; transform: translate(0px, 2px); }
  32.42% { opacity: 0; transform: translate(2.6999999999999997px, 0.5px); }
  32.5% { opacity: 1; transform: translate(2.6999999999999997px, 0.5px); animation-timing-function: cubic-bezier(.1, .7, .4, 1); }
  51.67% { opacity: 1; transform: translate(9px, -5px) rotate(-120deg); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  75% { opacity: 1; transform: translate(10.080000000000002px, 0.5px) rotate(-200deg) scale(.4); animation-timing-function: steps(1, end); }
  78.42% { opacity: 0; transform: translate(0px, 2px); }
  100% { opacity: 0; transform: translate(0px, 2px); }
}
@media (prefers-reduced-motion: reduce) { .la-trophy .la-trophy__all, .la-trophy .la-trophy__fx-gold, .la-trophy .la-trophy__level, .la-trophy .la-trophy__fx-star, .la-trophy .la-trophy__fx-bit-1, .la-trophy .la-trophy__fx-bit-2, .la-trophy .la-trophy__fx-bit-3, .la-trophy .la-trophy__fx-bit-4, .la-trophy .la-trophy__fx-bit-5 { animation: none !important; } }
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
      <path className="la-trophy__fx-bit-1" d="M12-1.2V1" />
      <circle className="la-trophy__fx-bit-2" cx="12" cy="0" r="1.2" fill="currentColor" stroke="none" />
      <path className="la-trophy__fx-bit-3" d="M12-1.2V1" />
      <circle className="la-trophy__fx-bit-4" cx="12" cy="0" r="1.2" fill="currentColor" stroke="none" />
      <path className="la-trophy__fx-bit-5" d="M12-1.2V1" />
    </svg>
  )
}

export default TrophyIcon
