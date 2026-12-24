import { type SVGProps, useId } from 'react'

export interface SpadeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The ace of spades: the spade fills up with ink (as club does), and the ace is slapped down in its place, a white
// card with one spade on it; a black card with a white spade beats it, and the big solid spade trumps them both;
// then the ink drains away.
const css = `
.la-spade .la-spade__spade, .la-spade .la-spade__fx-ace, .la-spade .la-spade__fx-black { transform-box: view-box; transform-origin: 12px 12px; }
.la-spade .la-spade__fx-ace { opacity: 0; }
.la-spade .la-spade__fx-black { opacity: 0; }
.la-spade .la-spade__fx-ink { opacity: 0; }
.la-spade:hover .la-spade__fx-ace, .la-spade.la-on .la-spade__fx-ace { animation: la-spade-ace 1.3s both; }
.la-spade:hover .la-spade__fx-black, .la-spade.la-on .la-spade__fx-black { animation: la-spade-black 1.3s both; }
.la-spade:hover .la-spade__spade, .la-spade.la-on .la-spade__spade { animation: la-spade-slap 1.3s both; }
.la-spade:hover .la-spade__fx-ink, .la-spade.la-on .la-spade__fx-ink { animation: la-spade-ink 1.3s both; }
@keyframes la-spade-ace {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  16.15% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.15% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40%, 100% { opacity: 0; transform: none; }
}
@keyframes la-spade-black {
  0% { opacity: 0; transform: scale(0.72); animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  63.85%, 100% { opacity: 0; transform: none; }
}
@keyframes la-spade-slap {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.15% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  63.85% { opacity: 1; transform: scale(0.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.85%, 100% { opacity: 1; transform: none; }
}
@keyframes la-spade-ink {
  0% { opacity: 1; transform: translate(0px, 18px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.08% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: linear; }
  79.23% { opacity: 1; transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.38% { opacity: 1; transform: translate(0px, 18px); animation-timing-function: steps(1, end); }
  95.77%, 100% { opacity: 0; transform: translate(0px, 18px); }
}
@media (prefers-reduced-motion: reduce) { .la-spade .la-spade__fx-ace, .la-spade .la-spade__fx-black, .la-spade .la-spade__spade, .la-spade .la-spade__fx-ink { animation: none !important; } }
`

export function SpadeIcon({ size = 24, animate, className, ...props }: SpadeIconProps) {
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
      className={`la-spade${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-spade-leaf-${uid}`}>
          <path d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5z" />
        </clipPath>
        <mask id={`la-spade-pip-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path fill="#000" stroke="#000" strokeWidth={.8} d="M12 7.2c-1.2 2-4 3.3-4 5.6a2 2 0 0 0 3.4 1.4l-.7 2.4h2.6l-.7-2.4a2 2 0 0 0 3.4-1.4c0-2.3-2.8-3.6-4-5.6z" />
        </mask>
      </defs>
      <g className="la-spade__spade">
        <g clipPath={`url(#la-spade-leaf-${uid})`}>
          <path className="la-spade__fx-ink" fill="currentColor" stroke="none" d="M0 2h24v18H0z" />
        </g>
        <path d="M12 18v4" />
        <path d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
      </g>
      <rect className="la-spade__fx-ace" x="4" y="2" width="16" height="20" rx="2" />
      <path className="la-spade__fx-ace" fill="currentColor" strokeWidth={.8} d="M12 7.2c-1.2 2-4 3.3-4 5.6a2 2 0 0 0 3.4 1.4l-.7 2.4h2.6l-.7-2.4a2 2 0 0 0 3.4-1.4c0-2.3-2.8-3.6-4-5.6z" />
      <rect className="la-spade__fx-black" mask={`url(#la-spade-pip-${uid})`} x="4" y="2" width="16" height="20" rx="2" fill="currentColor" />
    </svg>
  )
}

export default SpadeIcon
