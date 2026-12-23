import { useId, type SVGProps } from 'react'

export interface MemoryStickIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Seated in its slot: the stick hops up, a slot rises under it, it is pressed in with a click, and it fills up with
// data from left to right, its chips showing through, before it runs empty and the slot drops away.
const css = `
.la-memory-stick { overflow: visible; }
.la-memory-stick .la-memory-stick__fx-slot { opacity: 0; }
.la-memory-stick .la-memory-stick__fx-fill { opacity: 0; }
.la-memory-stick:hover .la-memory-stick__stick, .la-memory-stick.la-on .la-memory-stick__stick { animation: la-memory-stick-stick 1.2s both; }
.la-memory-stick:hover .la-memory-stick__fx-slot, .la-memory-stick.la-on .la-memory-stick__fx-slot { animation: la-memory-stick-slot 1.2s both; }
.la-memory-stick:hover .la-memory-stick__cut, .la-memory-stick.la-on .la-memory-stick__cut { animation: la-memory-stick-cut 1.2s both; }
.la-memory-stick:hover .la-memory-stick__fx-fill, .la-memory-stick.la-on .la-memory-stick__fx-fill { animation: la-memory-stick-fill 1.2s both; }
@keyframes la-memory-stick-stick {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16%, 24% { transform: translateY(-4.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 100% { transform: none; }
}
@keyframes la-memory-stick-slot {
  0% { opacity: 0; transform: translateY(5px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translateY(5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  18%, 32% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  33% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  92% { opacity: 1; transform: translateY(5.5px); animation-timing-function: steps(1, end); }
  93%, 100% { opacity: 0; transform: translateY(5.5px); }
}
@keyframes la-memory-stick-cut {
  0%, 36% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58%, 72% { transform: translateX(24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: translateX(48px); animation-timing-function: steps(1, end); }
  91%, 100% { transform: none; }
}
@keyframes la-memory-stick-fill {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  36% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58%, 72% { opacity: 1; transform: translateX(24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: translateX(48px); animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-memory-stick .la-memory-stick__stick, .la-memory-stick .la-memory-stick__fx-slot, .la-memory-stick .la-memory-stick__cut, .la-memory-stick .la-memory-stick__fx-fill { animation: none !important; } }
`

export function MemoryStickIcon({ size = 24, animate, className, ...props }: MemoryStickIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const fullId = `la-memory-stick-full-${uid}`
  const emptyId = `la-memory-stick-empty-${uid}`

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
      className={`la-memory-stick${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={fullId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="1" y="5" width="22" height="12" rx="3" fill="white" stroke="none" />
          <path stroke="black" d="M8 12v-2M12 12v-2M16 12v-2M1 11h2.5M23 11h-2.5" />
        </mask>
        <mask id={emptyId} maskUnits="userSpaceOnUse" stroke="none" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" />
          <rect className="la-memory-stick__cut" x="-23.6" y="4" width="23.2" height="14" fill="black" />
        </mask>
      </defs>
      <g className="la-memory-stick__stick">
        <g mask={`url(#${emptyId})`}>
          <path d="M12 12v-2" />
          <path d="M16 12v-2" />
          <path d="M2 11h1.5" />
          <path d="M20.5 11H22" />
          <path d="M8 12v-2" />
          <rect x="2" y="6" width="20" height="10" rx="2" />
        </g>
        <path d="M12 18v-2" />
        <path d="M16 18v-2" />
        <path d="M20 18v-2" />
        <path d="M4 18v-2" />
        <path d="M8 18v-2" />
        {/* the data that fills the stick, with the chips cut out of it */}
        <g mask={`url(#${fullId})`}>
          <rect className="la-memory-stick__fx-fill" x="-24" y="4" width="24" height="14" fill="currentColor" stroke="none" />
        </g>
      </g>
      <rect className="la-memory-stick__fx-slot" x="2" y="18.6" width="20" height="4" rx="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default MemoryStickIcon
