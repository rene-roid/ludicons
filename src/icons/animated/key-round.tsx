import { type SVGProps, useId } from 'react'

export interface KeyRoundIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The blade of the key slides up behind its round head and shoots out again with a small kick, like key and key-
// square; then the key glides back. Lucide draws the key as one line, so matching __fx pieces stand in while the
// blade moves, and the ring of the head closes over it.
const css = `
.la-key-round .la-key-round__fx-blade, .la-key-round .la-key-round__fx-head, .la-key-round .la-key-round__fx-gap { opacity: 0; }
.la-key-round:hover .la-key-round__fx-blade, .la-key-round.la-on .la-key-round__fx-blade { animation: la-key-round-parts 1s both, la-key-round-blade 1s both; }
.la-key-round:hover .la-key-round__fx-head, .la-key-round.la-on .la-key-round__fx-head { animation: la-key-round-parts 1s both; }
.la-key-round:hover .la-key-round__hole, .la-key-round.la-on .la-key-round__hole { animation: la-key-round-hole 1s both; }
.la-key-round:hover .la-key-round__key, .la-key-round.la-on .la-key-round__key { animation: la-key-round-key 1s both; }
.la-key-round:hover .la-key-round__whole, .la-key-round.la-on .la-key-round__whole { animation: la-key-round-whole 1s both; }
.la-key-round:hover .la-key-round__fx-gap, .la-key-round.la-on .la-key-round__fx-gap { animation: la-key-round-gap 1s both; }
@keyframes la-key-round-parts {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 0; }
}
@keyframes la-key-round-blade {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: translate(4.2px, -4.2px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-key-round-hole {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34%, 46% { transform: translate(1px, -1px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-key-round-key {
  0%, 59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { transform: translate(-.9px, .9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94%, 100% { transform: none; }
}
@keyframes la-key-round-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  96%, 100% { opacity: 1; }
}
@keyframes la-key-round-gap {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20%, 50% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  64% { opacity: 1; stroke-dasharray: .1 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-key-round .la-key-round__fx-blade, .la-key-round .la-key-round__fx-head, .la-key-round .la-key-round__hole, .la-key-round .la-key-round__key, .la-key-round .la-key-round__whole, .la-key-round .la-key-round__fx-gap { animation: none !important; } }
`

export function KeyRoundIcon({ size = 24, animate, className, ...props }: KeyRoundIconProps) {
  const id = `la-key-round-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-key-round${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle cx="15.538" cy="8.462" r="6.5" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-key-round__key">
        <path className="la-key-round__whole" d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
        <g mask={`url(#${id}-behind)`}>
          <path className="la-key-round__fx-blade" d="m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" />
        </g>
        <path className="la-key-round__fx-head" d="M13.4 14.6a6.5 6.5 0 1 0-4-4" />
        <path className="la-key-round__fx-gap" pathLength={1} d="M9.4 10.6a6.5 6.5 0 0 0 4 4" />
        <circle className="la-key-round__hole" cx="16.5" cy="7.5" r=".5" fill="currentColor" />
      </g>
    </svg>
  )
}

export default KeyRoundIcon
