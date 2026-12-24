import { type SVGProps, useId } from 'react'

export interface SchoolIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Lights on: it gets dark over the school from the ground up, the round window and the door glowing small in it; then the
// window lights up in full, and the door after it, and as the light of day returns they are outlines again.
const css = `
.la-school .la-school__fx-night { opacity: 0; }
.la-school .la-school__fx-lamp { transform: scale(0); transform-box: view-box; transform-origin: 12px 9px; }
.la-school .la-school__fx-door { transform: scale(0); transform-box: view-box; transform-origin: 12px 21px; }
.la-school:hover .la-school__fx-night, .la-school.la-on .la-school__fx-night { animation: la-school-fx-night 1.06s both; }
.la-school:hover .la-school__fx-lamp, .la-school.la-on .la-school__fx-lamp { animation: la-school-fx-lamp 1.06s both; }
.la-school:hover .la-school__fx-door, .la-school.la-on .la-school__fx-door { animation: la-school-fx-door 1.06s both; }
@keyframes la-school-fx-night {
  0%, 1.89% { opacity: 1; transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  35.85%, 66.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.23%, 100% { opacity: 1; transform: translateY(22px); }
}
@keyframes la-school-fx-lamp {
  0%, 30% { transform: scale(.45); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  44% { transform: none; animation-timing-function: steps(1, end); }
  97.17%, 100% { transform: scale(.45); }
}
@keyframes la-school-fx-door {
  0%, 38% { transform: scale(.435, .755); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  52% { transform: none; animation-timing-function: steps(1, end); }
  97.17%, 100% { transform: scale(.435, .755); }
}
@media (prefers-reduced-motion: reduce) { .la-school .la-school__fx-night, .la-school .la-school__fx-lamp, .la-school .la-school__fx-door { animation: none !important; } }
`

export function SchoolIcon({ size = 24, animate, className, ...props }: SchoolIconProps) {
  const id = `la-school-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-school${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-school__fx-night" fill="#000" stroke="none" d="M0 1h24v22H0z" />
        </mask>
        <mask id={`${id}-dark`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path d="M6 4.933 11.106 2.21a2 2 0 0 1 1.788 0L18 4.933V11l3.52 2.147a1 1 0 0 1 .48.853v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5a1 1 0 0 1 .48-.853L6 11z" fill="#fff" stroke="none" />
          <circle className="la-school__fx-lamp" cx="12" cy="9" r="2.2" fill="#000" stroke="none" />
          <path className="la-school__fx-door" d="M9.7 21.5V18a2.3 2.3 0 0 1 4.6 0v3.5z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-bare)`}>
        <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
        <circle cx="12" cy="9" r="2" />
      </g>
      <path d="M18 4.933V21" />
      <path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6" />
      <path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11" />
      <path d="M6 4.933V21" />
      <g mask={`url(#${id}-dark)`}>
        <path className="la-school__fx-night" fill="currentColor" stroke="none" d="M0 1h24v22H0z" />
      </g>
    </svg>
  )
}

export default SchoolIcon
