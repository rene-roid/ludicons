import { useId, type SVGProps } from 'react'

export interface PaperBagIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled up: three things go into the bag one after another and it gets fuller each time, up to the fold; it
// stands full for a beat and empties again.
const css = `
.la-paper-bag .la-paper-bag__fx-full { opacity: 0; }
.la-paper-bag:hover .la-paper-bag__fx-full, .la-paper-bag.la-on .la-paper-bag__fx-full { animation: la-paper-bag-full 1.15s both; }
@keyframes la-paper-bag-full {
  0% { opacity: 1; transform: translateY(14.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 18% { opacity: 1; transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 36% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 62% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94% { opacity: 1; transform: translateY(14.5px); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: translateY(14.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-paper-bag .la-paper-bag__fx-full { animation: none !important; } }
`

export function PaperBagIcon({ size = 24, animate, className, ...props }: PaperBagIconProps) {
  const id = `la-paper-bag-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-paper-bag${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-front`}><path d="M8 21v-8.35a5 5 0 0 0-.53-2.23L7 9.3h13.2A12 12 0 0 1 21 14v5a2 2 0 0 1-2 2z" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-front)`}>
        <path className="la-paper-bag__fx-full" fill="currentColor" stroke="none" d="M6 7h16v15H6z" />
      </g>
      <path d="M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5c0-2.334-1.816-4.668-2.622-7.002" />
      <path d="M7 3h11.379a2 2 0 0 1 1.789 1.106l.723 1.447A1 1 0 0 1 19.997 7h-8.525a2 2 0 0 1-1.789-1.106L8.79 4.105a2 2 0 1 0-3.579 1.789l2.261 4.522A5 5 0 0 1 8 12.652V21" />
    </svg>
  )
}

export default PaperBagIcon
