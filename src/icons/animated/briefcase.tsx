import type { SVGProps } from 'react'

export interface BriefcaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off to work: the case is carried by its handle, swings forward, back and forward again, and is set down
// on the desk with one solid thud.
const css = `
.la-briefcase .la-briefcase__swing { transform-box: view-box; transform-origin: 12px 11px; }
.la-briefcase:hover .la-briefcase__swing, .la-briefcase.la-on .la-briefcase__swing { animation: la-briefcase-swing 1.1s both; }
@keyframes la-briefcase-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17% { transform: rotate(9.5deg); animation-timing-function: ease-in-out; }
  40% { transform: rotate(-9.5deg); animation-timing-function: ease-in-out; }
  60%, 64% { transform: rotate(8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73%, 79% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase .la-briefcase__swing { animation: none !important; } }
`

export function BriefcaseIcon({ size = 24, animate, className, ...props }: BriefcaseIconProps) {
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
      className={`la-briefcase${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase__swing">
        <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseIcon
