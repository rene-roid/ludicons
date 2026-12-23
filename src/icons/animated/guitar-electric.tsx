import { useId } from 'react'
import type { SVGProps } from 'react'

export interface GuitarElectricIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Power chord: a pick winds up above the guitar and slams down across the strings in one hard stroke; the strings ring
// on and the amp answers: a lightning bolt cracks out of them, flickers once and is gone.
// The pick cuts a gap round itself as it crosses the lines.
const css = `
.la-guitar-electric .la-guitar-electric__fx-pick, .la-guitar-electric .la-guitar-electric__fx-bolt { transform-box: view-box; transform-origin: 0 0; transform: scale(0); }
.la-guitar-electric .la-guitar-electric__fx-bow, .la-guitar-electric .la-guitar-electric__fx-bend { opacity: 0; }
.la-guitar-electric .la-guitar-electric__guitar { transform-box: view-box; transform-origin: 13px 11px; }
.la-guitar-electric:hover .la-guitar-electric__fx-pick, .la-guitar-electric.la-on .la-guitar-electric__fx-pick { animation: la-guitar-electric-strum 1.15s both; }
.la-guitar-electric:hover .la-guitar-electric__guitar, .la-guitar-electric.la-on .la-guitar-electric__guitar { animation: la-guitar-electric-kick 1.15s both; }
.la-guitar-electric:hover .la-guitar-electric__neck, .la-guitar-electric.la-on .la-guitar-electric__neck { animation: la-guitar-electric-neck 1.15s steps(1, end) both; }
.la-guitar-electric:hover .la-guitar-electric__fx-bow, .la-guitar-electric.la-on .la-guitar-electric__fx-bow { animation: la-guitar-electric-bow 1.15s steps(1, end) both; }
.la-guitar-electric:hover .la-guitar-electric__fx-bend, .la-guitar-electric.la-on .la-guitar-electric__fx-bend { animation: la-guitar-electric-bend 1.15s steps(1, end) both; }
.la-guitar-electric:hover .la-guitar-electric__fx-bolt, .la-guitar-electric.la-on .la-guitar-electric__fx-bolt { animation: la-guitar-electric-bolt 1.15s both; }
@keyframes la-guitar-electric-strum {
  0% { transform: translate(4.6px, 5.6px) rotate(45deg) scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  12% { transform: translate(4.6px, 5.6px) rotate(45deg) scale(1); animation-timing-function: ease-in-out; }
  28% { transform: translate(3.8px, 4.8px) rotate(60deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .5); }
  40%, 62% { transform: translate(20px, 20px) rotate(20deg) scale(1); animation-timing-function: ease-in; }
  74%, 100% { transform: translate(20px, 20px) rotate(20deg) scale(0); }
}
@keyframes la-guitar-electric-kick {
  0%, 35% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 68% { transform: rotate(4deg); animation-timing-function: ease-in-out; }
  94%, 100% { transform: none; }
}
@keyframes la-guitar-electric-bolt {
  0%, 40% { transform: translate(8px, 9px) rotate(0deg) scale(0); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  47%, 53% { transform: translate(5px, 5.8px) rotate(0deg) scale(1); opacity: 1; animation-timing-function: steps(1, end); }
  53.1%, 58% { transform: translate(5px, 5.8px) rotate(0deg) scale(1); opacity: 0; animation-timing-function: steps(1, end); }
  58.1%, 80% { transform: translate(5px, 5.8px) rotate(0deg) scale(1); opacity: 1; animation-timing-function: ease-in; }
  90%, 100% { transform: translate(3.6px, 4px) rotate(0deg) scale(0); opacity: 1; }
}
@keyframes la-guitar-electric-neck {
  0% { opacity: 1; }
  37% { opacity: 0; }
  77% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-guitar-electric-bow {
  0% { opacity: 0; }
  37% { opacity: 1; }
  42% { opacity: 0; }
  47% { opacity: 1; }
  52% { opacity: 0; }
  57% { opacity: 1; }
  62% { opacity: 0; }
  67% { opacity: 1; }
  72% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-guitar-electric-bend {
  0% { opacity: 0; }
  42% { opacity: 1; }
  47% { opacity: 0; }
  52% { opacity: 1; }
  57% { opacity: 0; }
  62% { opacity: 1; }
  67% { opacity: 0; }
  72% { opacity: 1; }
  77% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-guitar-electric .la-guitar-electric__fx-pick, .la-guitar-electric .la-guitar-electric__guitar, .la-guitar-electric .la-guitar-electric__neck, .la-guitar-electric .la-guitar-electric__fx-bow, .la-guitar-electric .la-guitar-electric__fx-bend, .la-guitar-electric .la-guitar-electric__fx-bolt { animation: none !important; } }
`

export function GuitarElectricIcon({ size = 24, animate, className, ...props }: GuitarElectricIconProps) {
  const maskId = `la-guitar-electric-mask-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-guitar-electric${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <path className="la-guitar-electric__fx-pick" d="M-2-1.9h4a.5.5 0 0 1 .4.8L.5 2a.6.6 0 0 1-1 0L-2.4-1.1a.5.5 0 0 1 .4-.8z" fill="#000" stroke="#000" strokeWidth={4} />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <g className="la-guitar-electric__guitar">
          <path className="la-guitar-electric__neck" d="m12.172 11.828 4.242-4.242" />
          <path className="la-guitar-electric__fx-bow" d="M12.172 11.828Q16 11.4 16.414 7.586" />
          <path className="la-guitar-electric__fx-bend" d="M12.172 11.828Q12.6 8 16.414 7.586" />
          <path d="M16.414 7.586A2 2 0 0 0 17 6.172V5a2 2 0 0 1 1.177-1.823L20.59 2.09a1 1 0 0 1 1.32 1.32l-1.088 2.412A2 2 0 0 1 19 7h-1a2 2 0 0 0-1.586.586" />
          <path d="m6 16 2 2" />
          <path d="M8.23 9.85a3 3 0 0 1 1.28-1.454 1 1 0 0 1 1.496.815 4 4 0 0 0 3.783 3.783 1 1 0 0 1 .815 1.496 3 3 0 0 1-1.454 1.28l-.92.38A2 2 0 0 0 12 18a4 4 0 0 1-4 4 6 6 0 0 1-6-6 4 4 0 0 1 4-4 2 2 0 0 0 1.85-1.23z" />
        </g>
      </g>
      <path className="la-guitar-electric__fx-pick" d="M-2-1.9h4a.5.5 0 0 1 .4.8L.5 2a.6.6 0 0 1-1 0L-2.4-1.1a.5.5 0 0 1 .4-.8z" fill="currentColor" strokeWidth={1.2} />
      <path className="la-guitar-electric__fx-bolt" d="M1.4-3.8-2.2.6h4L-1.6 4.6" />
    </svg>
  )
}

export default GuitarElectricIcon
