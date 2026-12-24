import { type SVGProps, useId } from 'react'

export interface NewspaperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Extra, extra! Like in the old films, the paper goes spinning off into the distance and comes spinning back at you
// as a special edition, a solid front page with a huge exclamation mark; it stops dead, is read, and the ordinary
// news rolls back down over it.
const css = `
.la-newspaper { overflow: visible; }
.la-newspaper .la-newspaper__fx-extra, .la-newspaper .la-newspaper__fx-wipe { opacity: 0; }
.la-newspaper .la-newspaper__zoom { transform-box: view-box; transform-origin: 12px 12px; }
.la-newspaper .la-newspaper__spin { transform-box: view-box; transform-origin: 12px 12px; }
.la-newspaper:hover .la-newspaper__zoom, .la-newspaper.la-on .la-newspaper__zoom { animation: la-newspaper-zoom 1.2s both; }
.la-newspaper:hover .la-newspaper__spin, .la-newspaper.la-on .la-newspaper__spin { animation: la-newspaper-spin 1.2s both; }
.la-newspaper:hover .la-newspaper__fx-extra, .la-newspaper.la-on .la-newspaper__fx-extra { animation: la-newspaper-prop-extra 1.2s both; }
.la-newspaper:hover .la-newspaper__wipe-old, .la-newspaper.la-on .la-newspaper__wipe-old { animation: la-newspaper-wipe-old 1.2s both; }
.la-newspaper:hover .la-newspaper__fx-wipe, .la-newspaper.la-on .la-newspaper__fx-wipe { animation: la-newspaper-prop-wipe 1.2s both; }
@keyframes la-newspaper-zoom {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.5% { transform: scale(.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.33% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-newspaper-spin {
  0% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.5% { transform: rotate(300deg); animation-timing-function: linear; }
  53.33% { transform: rotate(1080deg); animation-timing-function: steps(1, end); }
  53.42% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-newspaper-prop-extra {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; animation-timing-function: steps(1, end); }
  90% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-newspaper-wipe-old {
  0% { transform: none; animation-timing-function: steps(1, end); }
  22.5% { transform: translateY(-24px); animation-timing-function: steps(1, end); }
  75% { transform: translateY(-24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { transform: none; animation-timing-function: linear; }
  100% { transform: none; }
}
@keyframes la-newspaper-prop-wipe {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: translateY(24px); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translateY(24px); }
}
@media (prefers-reduced-motion: reduce) { .la-newspaper .la-newspaper__zoom, .la-newspaper .la-newspaper__spin, .la-newspaper .la-newspaper__fx-extra, .la-newspaper .la-newspaper__wipe-old, .la-newspaper .la-newspaper__fx-wipe { animation: none !important; } }
`

export function NewspaperIcon({ size = 24, animate, className, ...props }: NewspaperIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const oldId = `la-newspaper-old-${uid}`
  const extraId = `la-newspaper-extra-${uid}`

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
      className={`la-newspaper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={oldId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect className="la-newspaper__wipe-old" width="24" height="24" fill="white" />
        </mask>
        <mask id={extraId} maskUnits="userSpaceOnUse" stroke="none" x="-12" y="-12" width="48" height="48" >
          <rect className="la-newspaper__fx-wipe" width="24" height="24" fill="white" />
          <path stroke="black" strokeWidth={3.4} d="M14 6.4v6.4" />
          <path stroke="black" strokeWidth={3.8} d="M14 17.6h.01" />
        </mask>
      </defs>
      <g className="la-newspaper__zoom">
        <g className="la-newspaper__spin">
          <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2" />
          <g mask={`url(#${oldId})`}>
            <path d="M15 18h-5" />
            <path d="M18 14h-8" />
            <rect width="8" height="4" x="10" y="6" rx="1" />
          </g>
          <g mask={`url(#${extraId})`}>
            <path className="la-newspaper__fx-extra" fill="currentColor" stroke="none" d="M8 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6V4a2 2 0 0 1 2-2z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default NewspaperIcon
