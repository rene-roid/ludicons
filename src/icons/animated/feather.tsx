import { type SVGProps, useId } from 'react'

export interface FeatherIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dipped in ink: the ink is drawn up the quill and fills the feather from the foot to the tip, with its shaft and
// barb left light, then runs down again.
const css = `
.la-feather .la-feather__fx-ink { opacity: 0; }
.la-feather:hover .la-feather__level, .la-feather.la-on .la-feather__level { animation: la-feather-level 1.05s both; }
.la-feather:hover .la-feather__fx-ink, .la-feather.la-on .la-feather__fx-ink { animation: la-feather-fx-ink 1.05s both; }
@keyframes la-feather-level {
  0%, 3.81% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95%, 58.1% { transform: translate(19.4px, -19.4px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  97.14%, 100% { transform: none; }
}
@keyframes la-feather-fx-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-feather .la-feather__level, .la-feather .la-feather__fx-ink { animation: none !important; } }
`

export function FeatherIcon({ size = 24, animate, className, ...props }: FeatherIconProps) {
  const id = `la-feather-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-feather${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-vane`}>
          <path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z" />
        </clipPath>
        <mask id={`${id}-wet`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <g className="la-feather__level">
            <path fill="#fff" stroke="none" d="M-16.8.8 23.2 40.8-6.8 70.8-46.8 30.8z" />
          </g>
          <path d="M16 8 2 22" stroke="#000" />
          <path d="M17.488 15H9" stroke="#000" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-vane)`}>
            <g className="la-feather__level">
              <path fill="#000" stroke="none" d="M-16.8.8 23.2 40.8-6.8 70.8-46.8 30.8z" />
            </g>
          </g>
        </mask>
      </defs>
      <path d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M16 8 2 22" />
        <path d="M17.488 15H9" />
      </g>
      <g mask={`url(#${id}-wet)`}>
        <path className="la-feather__fx-ink" fill="currentColor" stroke="none" d="M14.086 18.412A2 2 0 0 1 12.67 19H5v-7.672a2 2 0 0 1 .586-1.414L11.75 3.75a6 6 0 1 1 8.49 8.49z" />
      </g>
    </svg>
  )
}

export default FeatherIcon
