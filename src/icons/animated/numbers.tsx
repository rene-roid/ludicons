import { useId, type SVGProps } from 'react'

export interface NumbersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Counted off: a solid tile opens on the 1, steps on to the 2 and then to the 3, each number white on it while it is
// there, and it closes again on the last one.
const css = `
.la-numbers .la-numbers__fx-tile { transform-box: view-box; transform-origin: 0 0; transform: translate(11.5px, 6px) scale(0); }
.la-numbers:hover .la-numbers__fx-tile, .la-numbers.la-on .la-numbers__fx-tile { animation: la-numbers-tile 1.1s both; }
@keyframes la-numbers-tile {
  0% { transform: translate(11.5px, 6px) scale(0); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  15%, 25% { transform: translate(11.5px, 6px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  42%, 49% { transform: translate(6px, 18px); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  66%, 74% { transform: translate(18px, 18px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  97%, 100% { transform: translate(18px, 18px) scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-numbers .la-numbers__fx-tile { transform-box: view-box; transform-origin: 0 0; animation: none !important; } }
`

export function NumbersIcon({ size = 24, animate, className, ...props }: NumbersIconProps) {
  const id = `la-numbers-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-numbers${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-off`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-numbers__fx-tile" x="-5" y="-6" width="10" height="12" rx="2.5" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-on`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="m10 4 2.6-1.95a.25.25 0 0 1 .4.2V10" />
            <path d="M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4 2 2 0 0 1 0 4 4 4 0 0 1-2-.535" />
            <path d="M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-off)`}>
        <path d="m10 4 2.6-1.95a.25.25 0 0 1 .4.2V10" />
        <path d="M16 14.535A4 4 0 0 1 18 14a2 2 0 0 1 0 4 2 2 0 0 1 0 4 4 4 0 0 1-2-.535" />
        <path d="M8 22H4.5a.5.5 0 0 1-.5-.5c0-2.68 4-2.932 4-5.5a2 2 0 0 0-2-2 2.5 2.5 0 0 0-2 1" />
      </g>
      <g mask={`url(#${id}-on)`}>
        <rect className="la-numbers__fx-tile" x="-5" y="-6" width="10" height="12" rx="2.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default NumbersIcon
