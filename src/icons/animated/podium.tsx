import { useId, type SVGProps } from 'react'

export interface PodiumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Medal ceremony: the 1 drops onto the front of the tallest block and turns it solid gold, then the winners step up behind their
// blocks: bronze, silver, and the champion with both arms in the air; they step down and the 1 floats back up.
const css = `
.la-podium .la-podium__fx-gold, .la-podium .la-podium__fx-bronze, .la-podium .la-podium__fx-silver, .la-podium .la-podium__fx-champion { opacity: 0; }
.la-podium .la-podium__fx-champion-arms { transform-box: view-box; transform-origin: 12px 6.6px; }
.la-podium:hover .la-podium__one, .la-podium.la-on .la-podium__one { animation: la-podium-one 1.2s both, la-podium-one-ink 1.2s steps(1, end) both; }
.la-podium:hover .la-podium__stage, .la-podium.la-on .la-podium__stage { animation: la-podium-jolt 1.2s both; }
.la-podium:hover .la-podium__fx-gold, .la-podium.la-on .la-podium__fx-gold { animation: la-podium-gold 1.2s steps(1, end) both; }
.la-podium:hover .la-podium__fx-bronze, .la-podium.la-on .la-podium__fx-bronze, .la-podium:hover .la-podium__fx-silver, .la-podium.la-on .la-podium__fx-silver, .la-podium:hover .la-podium__fx-champion, .la-podium.la-on .la-podium__fx-champion { animation: la-podium-cast 1.2s steps(1, end) both; }
.la-podium:hover .la-podium__fx-bronze-body, .la-podium.la-on .la-podium__fx-bronze-body { animation: la-podium-bronze 1.2s both; }
.la-podium:hover .la-podium__fx-silver-body, .la-podium.la-on .la-podium__fx-silver-body { animation: la-podium-silver 1.2s both; }
.la-podium:hover .la-podium__fx-champion-body, .la-podium.la-on .la-podium__fx-champion-body { animation: la-podium-champion 1.2s both; }
.la-podium:hover .la-podium__fx-champion-arms, .la-podium.la-on .la-podium__fx-champion-arms { animation: la-podium-arms 1.2s both; }
@keyframes la-podium-one {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  13.33%, 85.83% { transform: translate(.5px, 11.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  98.33%, 100% { transform: none; }
}
@keyframes la-podium-one-ink {
  0% { opacity: 1; }
  13.33% { opacity: 0; }
  85.83%, 100% { opacity: 1; }
}
@keyframes la-podium-jolt {
  0%, 12.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { transform: translateY(1px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  25% { transform: none; }
  100% { transform: none; }
}
@keyframes la-podium-gold {
  0% { opacity: 0; }
  13.33% { opacity: 1; }
  85.83%, 100% { opacity: 0; }
}
@keyframes la-podium-cast {
  0% { opacity: 0; }
  16.67% { opacity: 1; }
  87.08%, 100% { opacity: 0; }
}
@keyframes la-podium-bronze {
  0%, 19.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: translateY(9px); }
}
@keyframes la-podium-silver {
  0%, 29.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: translateY(9px); }
}
@keyframes la-podium-champion {
  0%, 39.17% { transform: translateY(9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 77.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.67%, 100% { transform: translateY(9px); }
}
@keyframes la-podium-arms {
  0%, 48.33% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56.67% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-podium .la-podium__one, .la-podium .la-podium__stage, .la-podium .la-podium__fx-gold, .la-podium .la-podium__fx-bronze, .la-podium .la-podium__fx-silver, .la-podium .la-podium__fx-champion, .la-podium .la-podium__fx-bronze-body, .la-podium .la-podium__fx-silver-body, .la-podium .la-podium__fx-champion-body, .la-podium .la-podium__fx-champion-arms { animation: none !important; } }
`

export function PodiumIcon({ size = 24, animate, className, ...props }: PodiumIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const cutId = `la-podium-cut-${uid}`
  const leftId = `la-podium-left-${uid}`
  const rightId = `la-podium-right-${uid}`
  const topId = `la-podium-top-${uid}`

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
      className={`la-podium${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={cutId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path transform="translate(.5 11.5)" stroke="black" d="M12 6V2h-1" />
        </mask>
        <clipPath id={leftId}><path d="M0-4h9v17H0z" /></clipPath>
        <clipPath id={rightId}><path d="M15-4h9v19h-9z" /></clipPath>
        <clipPath id={topId}><path d="M4-4h16V9H4z" /></clipPath>
      </defs>
      <path className="la-podium__one" d="M12 6V2h-1" />
      <g className="la-podium__stage">
        <path d="M9 15a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1" />
        <path d="M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10" />
        <g mask={`url(#${cutId})`}>
          <path className="la-podium__fx-gold" fill="currentColor" d="M9 21V11a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v10z" />
        </g>
      </g>
      <g className="la-podium__fx-silver" clipPath={`url(#${leftId})`} fill="currentColor" stroke="none">
        <g className="la-podium__fx-silver-body">
          <circle className="la-podium__fx-silver-head" cx="4.5" cy="6.8" r="1.8" />
          <path className="la-podium__fx-silver-bust" d="M1.9 13v-1a2.6 2.6 0 0 1 5.2 0v1z" />
        </g>
      </g>
      <g className="la-podium__fx-bronze" clipPath={`url(#${rightId})`} fill="currentColor" stroke="none">
        <g className="la-podium__fx-bronze-body">
          <circle className="la-podium__fx-bronze-head" cx="19.5" cy="8.8" r="1.8" />
          <path className="la-podium__fx-bronze-bust" d="M16.9 15v-1a2.6 2.6 0 0 1 5.2 0v1z" />
        </g>
      </g>
      <g className="la-podium__fx-champion" clipPath={`url(#${topId})`} fill="currentColor" stroke="none">
        <g className="la-podium__fx-champion-body">
          <circle className="la-podium__fx-champion-head" cx="12" cy="2.8" r="1.8" />
          <path className="la-podium__fx-champion-bust" d="M9.4 9v-1a2.6 2.6 0 0 1 5.2 0v1z" />
          <path className="la-podium__fx-champion-arms" fill="none" stroke="currentColor" strokeWidth={1.8} d="M10.4 7 7.6 2.6M13.6 7l2.8-4.4" />
        </g>
      </g>
    </svg>
  )
}

export default PodiumIcon
