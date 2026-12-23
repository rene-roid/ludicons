import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BandageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// All better: the plaster is rolled back off the skin and there is the scratch, a jagged zigzag; it draws together
// and a little heart pops up in its place, and the plaster is rolled back down over it.
const css = `
.la-bandage .la-bandage__fx-roll, .la-bandage .la-bandage__fx-cut, .la-bandage .la-bandage__fx-heart { opacity: 0; }
.la-bandage .la-bandage__fx-cut { transform-box: view-box; transform-origin: 15.600px 12px; }
.la-bandage .la-bandage__fx-heart { transform-box: view-box; transform-origin: 15.600px 12px; }
.la-bandage:hover .la-bandage__keep, .la-bandage.la-on .la-bandage__keep { animation: la-bandage-keep 1300ms both; }
.la-bandage:hover .la-bandage__bare, .la-bandage.la-on .la-bandage__bare { animation: la-bandage-bare 1300ms both; }
.la-bandage:hover .la-bandage__fx-roll, .la-bandage.la-on .la-bandage__fx-roll { animation: la-bandage-fx-roll 1300ms both; }
.la-bandage:hover .la-bandage__fx-cut, .la-bandage.la-on .la-bandage__fx-cut { animation: la-bandage-fx-cut 1300ms both; }
.la-bandage:hover .la-bandage__fx-heart, .la-bandage.la-on .la-bandage__fx-heart { animation: la-bandage-fx-heart 1300ms both; }
@keyframes la-bandage-keep {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.85% { transform: translate(-18px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: translate(-34.4px, 0); animation-timing-function: steps(1, end); }
  69.23% { transform: translate(-34.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23% { transform: translate(-18px, 0); animation-timing-function: steps(1, end); }
  89.31% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bandage-bare {
  0% { transform: none; animation-timing-function: steps(1, end); }
  3.85% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { transform: translate(-16.4px, 0); animation-timing-function: steps(1, end); }
  69.23% { transform: translate(-16.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23% { transform: none; }
  100% { transform: none; }
}
@keyframes la-bandage-fx-roll {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  3.85% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.38% { opacity: 1; transform: translate(-16.4px, 0); animation-timing-function: steps(1, end); }
  69.23% { opacity: 1; transform: translate(-16.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.23% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  89.31% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-bandage-fx-cut {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4.62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  38.46% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.62% { opacity: 1; transform: scale(0.3); animation-timing-function: steps(1, end); }
  44.69% { opacity: 0; transform: scale(0.3); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0.3); }
}
@keyframes la-bandage-fx-heart {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44.62% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  88.46% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-bandage .la-bandage__keep, .la-bandage .la-bandage__bare, .la-bandage .la-bandage__fx-roll, .la-bandage .la-bandage__fx-cut, .la-bandage .la-bandage__fx-heart { animation: none !important; } }
`

export function BandageIcon({ size = 24, animate, className, ...props }: BandageIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-bandage${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bandage-stuck-${id}`}><rect className="la-bandage__keep" x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" /></mask>
        <mask maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48" id={`la-bandage-skin-${id}`}><rect className="la-bandage__bare" x="24" y="-12" width="32" height="48" fill="#fff" stroke="none" /></mask>
      </defs>
      {/* the skin under the plaster */}
      <g mask={`url(#la-bandage-skin-${id})`}>
        <path className="la-bandage__fx-cut" d="m10.6 13.8 2.5-4.1 2.5 4.6 2.5-4.6 2.5 4.1" />
        <path className="la-bandage__fx-heart" fill="currentColor" stroke="none" d="M15.6 16.2c-3.2-2.2-4.7-3.9-4.7-5.7a2.5 2.5 0 0 1 4.7-1.2 2.5 2.5 0 0 1 4.7 1.2c0 1.8-1.5 3.5-4.7 5.7z" />
      </g>
      <g mask={`url(#la-bandage-stuck-${id})`}>
        <path d="M10 10.01h.01" />
        <path d="M10 14.01h.01" />
        <path d="M14 10.01h.01" />
        <path d="M14 14.01h.01" />
        <path d="M18 6v12" />
        <path d="M6 6v12" />
        <rect x="2" y="6" width="20" height="12" rx="2" />
      </g>
      <rect className="la-bandage__fx-roll" x="18" y="5" width="4.4" height="14" rx="2.2" />
    </svg>
  )
}

export default BandageIcon
