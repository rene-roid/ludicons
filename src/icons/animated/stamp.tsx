import { type SVGProps, useId } from 'react'

export interface StampIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Approved: the stamp is raised and brought down hard, wet with ink; it lifts right off to show the fresh tick it has
// printed, waits while you look, and comes down again to where it was.
const css = `
.la-stamp { overflow: visible; }
.la-stamp .la-stamp__fx-print, .la-stamp .la-stamp__fx-ink { opacity: 0; }
.la-stamp:hover .la-stamp__stamp, .la-stamp.la-on .la-stamp__stamp { animation: la-stamp-stamp 1.2s both; }
.la-stamp:hover .la-stamp__base, .la-stamp.la-on .la-stamp__base { animation: la-stamp-base 1.2s both; }
.la-stamp:hover .la-stamp__fx-ink, .la-stamp.la-on .la-stamp__fx-ink { animation: la-stamp-prop-ink 1.2s both; }
.la-stamp:hover .la-stamp__fx-print, .la-stamp.la-on .la-stamp__fx-print { animation: la-stamp-prop-print 1.2s both; }
.la-stamp:hover .la-stamp__line, .la-stamp.la-on .la-stamp__line { animation: la-stamp-line 1.2s both; }
@keyframes la-stamp-stamp {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateY(-3px); animation-timing-function: linear; }
  17.5% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17% { transform: translateY(2px); animation-timing-function: linear; }
  33.33% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-7.4px); animation-timing-function: linear; }
  67.5% { transform: translateY(-7.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67% { transform: translateY(2px); animation-timing-function: linear; }
  81.67% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-stamp-base {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.17% { transform: translateY(-3px); animation-timing-function: linear; }
  17.5% { transform: translateY(-3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17% { transform: translateY(2px); animation-timing-function: linear; }
  33.33% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50% { transform: translateY(-7.4px); animation-timing-function: linear; }
  67.5% { transform: translateY(-7.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  76.67% { transform: translateY(2px); animation-timing-function: linear; }
  81.67% { transform: translateY(2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.17%, 100% { transform: none; }
}
@keyframes la-stamp-prop-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; animation-timing-function: steps(1, end); }
  82.08% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stamp-prop-print {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  24.17% { opacity: 1; animation-timing-function: steps(1, end); }
  80% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-stamp-line {
  0% { transform: none; animation-timing-function: linear; }
  23.75% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.67% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: none; animation-timing-function: linear; }
  76.25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.75% { transform: translateY(0.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.67%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-stamp .la-stamp__stamp, .la-stamp .la-stamp__base, .la-stamp .la-stamp__fx-ink, .la-stamp .la-stamp__fx-print, .la-stamp .la-stamp__line { animation: none !important; } }
`

export function StampIcon({ size = 24, animate, className, ...props }: StampIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pressId = `la-stamp-press-${uid}`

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
      className={`la-stamp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={pressId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect x="-12" y="-12" width="48" height="48" fill="white" stroke="none" />
          <path className="la-stamp__base" fill="black" stroke="black" strokeWidth={2.4} d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
          <path stroke="black" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" d="m9.4 17 1.9 1.7 3.5-3.4" />
        </mask>
      </defs>
      <g mask={`url(#${pressId})`}>
        <rect className="la-stamp__fx-print" x="5" y="13.9" width="14" height="6.2" rx="1.5" fill="currentColor" stroke="none" />
      </g>
      <path className="la-stamp__line" d="M5 22h14" />
      <g className="la-stamp__stamp">
        <path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13" />
        <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
        <path className="la-stamp__fx-ink" fill="currentColor" d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z" />
      </g>
    </svg>
  )
}

export default StampIcon
