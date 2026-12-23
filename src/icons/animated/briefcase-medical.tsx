import type { SVGProps } from 'react'

export interface BriefcaseMedicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// First aid arrives: the kit is set down with a thud and its cross thumps twice, lub-dub, like a heart
// starting again.
const css = `
.la-briefcase-medical .la-briefcase-medical__swing { transform-box: view-box; transform-origin: 12px 11px; }
.la-briefcase-medical .la-briefcase-medical__cross { transform-box: view-box; transform-origin: 12px 13px; }
.la-briefcase-medical:hover .la-briefcase-medical__swing, .la-briefcase-medical.la-on .la-briefcase-medical__swing { animation: la-briefcase-medical-swing 1.1s both; }
.la-briefcase-medical:hover .la-briefcase-medical__cross, .la-briefcase-medical.la-on .la-briefcase-medical__cross { animation: la-briefcase-medical-cross 1.1s both; }
@keyframes la-briefcase-medical-swing {
  0% { transform: none; animation-timing-function: ease-in-out; }
  15%, 19% { transform: rotate(-9deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28%, 32% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-briefcase-medical-cross {
  0%, 28% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36%, 39% { transform: scale(1.45); animation-timing-function: ease-in-out; }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58%, 63% { transform: scale(1.45); animation-timing-function: ease-in-out; }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-medical .la-briefcase-medical__swing, .la-briefcase-medical .la-briefcase-medical__cross { animation: none !important; } }
`

export function BriefcaseMedicalIcon({ size = 24, animate, className, ...props }: BriefcaseMedicalIconProps) {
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
      className={`la-briefcase-medical${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-briefcase-medical__swing">
        <g className="la-briefcase-medical__cross">
          <path d="M12 11v4" />
          <path d="M14 13h-4" />
        </g>
        <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M18 6v14" />
        <path d="M6 6v14" />
        <rect width="20" height="14" x="2" y="6" rx="2" />
      </g>
    </svg>
  )
}

export default BriefcaseMedicalIcon
