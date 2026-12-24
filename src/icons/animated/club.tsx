import { type SVGProps, useId } from 'react'

export interface ClubIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is trumps? The club fills up with ink and the deck is run through, spades, hearts, diamonds, each suit
// slapped down in place of the last, until it is clubs again; then the ink drains away.
const css = `
.la-club .la-club__fx-spade, .la-club .la-club__fx-heart, .la-club .la-club__fx-diamond, .la-club .la-club__ace { transform-box: view-box; transform-origin: 12px 12px; }
.la-club .la-club__fx-spade { opacity: 0; }
.la-club .la-club__fx-heart { opacity: 0; }
.la-club .la-club__fx-diamond { opacity: 0; }
.la-club .la-club__fx-ink { opacity: 0; }
.la-club:hover .la-club__fx-spade, .la-club.la-on .la-club__fx-spade { animation: la-club-spade 1.3s both; }
.la-club:hover .la-club__fx-heart, .la-club.la-on .la-club__fx-heart { animation: la-club-heart 1.3s both; }
.la-club:hover .la-club__fx-diamond, .la-club.la-on .la-club__fx-diamond { animation: la-club-diamond 1.3s both; }
.la-club:hover .la-club__ace, .la-club.la-on .la-club__ace { animation: la-club-slap 1.3s both; }
.la-club:hover .la-club__fx-ink, .la-club.la-on .la-club__fx-ink { animation: la-club-ink 1.3s both, la-club-ink-show 1.3s both; }
@keyframes la-club-spade {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  16.15% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  33.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-heart {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  33.85% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  51.54%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-diamond {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  51.54% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  61.54% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.23%, 100% { opacity: 0; transform: none; }
}
@keyframes la-club-slap {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.15% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  79.23%, 100% { opacity: 1; transform: none; }
}
@keyframes la-club-ink {
  0% { transform: translate(0px, 18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.08% { transform: none; animation-timing-function: linear; }
  81.54% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.15%, 100% { transform: translate(0px, 18px); }
}
@keyframes la-club-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.38% { opacity: 1; animation-timing-function: steps(1, end); }
  96.54%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-club .la-club__fx-spade, .la-club .la-club__fx-heart, .la-club .la-club__fx-diamond, .la-club .la-club__ace, .la-club .la-club__fx-ink { animation: none !important; } }
`

export function ClubIcon({ size = 24, animate, className, ...props }: ClubIconProps) {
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
      className={`la-club${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-club-leaf-${uid}`}>
          <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
        </clipPath>
      </defs>
      <g className="la-club__ace">
        <g clipPath={`url(#la-club-leaf-${uid})`}>
          <path className="la-club__fx-ink" fill="currentColor" stroke="none" d="M0 1h24v18H0z" />
        </g>
        <path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" />
        <path d="M12 17.66V22" />
      </g>
      <path className="la-club__fx-spade" fill="currentColor" d="M12 18v4-4M2 14.5a5.5 5.5 0 0 0 9.6 3.7.6.6 0 0 1 .8 0A5.5 5.5 0 0 0 22 14.5c0-2.3-1.5-4-3-5.5l-5.5-5.3a2 2 0 0 0-3 0L5 9c-1.5 1.5-3 3.2-3 5.5" />
      <path className="la-club__fx-heart" fill="currentColor" d="M2 9.5a5.5 5.5 0 0 1 9.6-3.7.6.6 0 0 0 .8 0A5.5 5.5 0 0 1 22 9.5c0 2.3-1.5 4-3 5.5l-5.5 5.3a2 2 0 0 1-3 0L5 15c-1.5-1.5-3-3.2-3-5.5" />
      <path className="la-club__fx-diamond" fill="currentColor" d="M13.2 2.8 19 10.9a2 2 0 0 1 0 2.2l-5.8 8.1a1.5 1.5 0 0 1-2.4 0L5 13.1a2 2 0 0 1 0-2.2l5.8-8.1a1.5 1.5 0 0 1 2.4 0z" />
    </svg>
  )
}

export default ClubIcon
