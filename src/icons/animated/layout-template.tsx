import { useId, type SVGProps } from 'react'

export interface LayoutTemplateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Another template: under the fixed header the narrow block is pulled across to the left in front of the wide one,
// which slips out from behind it to the right; a beat later they trade places back. The mask hides the wide block
// where the narrow one covers it.
const css = `
.la-layout-template:hover .la-layout-template__narrow, .la-layout-template.la-on .la-layout-template__narrow { animation: la-layout-template-narrow 1.15s both; }
.la-layout-template:hover .la-layout-template__wide, .la-layout-template.la-on .la-layout-template__wide { animation: la-layout-template-wide 1.15s both; }
.la-layout-template:hover .la-layout-template__cover, .la-layout-template.la-on .la-layout-template__cover { animation: la-layout-template-narrow 1.15s both; }
@keyframes la-layout-template-narrow {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(1px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(-13px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@keyframes la-layout-template-wide {
  0% { transform: none; animation-timing-function: ease-in-out; }
  13% { transform: translate(-1px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  42%, 53% { transform: translate(9px, 0); animation-timing-function: cubic-bezier(.6, 0, .25, 1); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-layout-template .la-layout-template__narrow, .la-layout-template .la-layout-template__wide, .la-layout-template .la-layout-template__cover { animation: none !important; } }
`

export function LayoutTemplateIcon({ size = 24, animate, className, ...props }: LayoutTemplateIconProps) {
  const maskId = `la-layout-template-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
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
      className={`la-layout-template${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-layout-template__cover" x="14" y="12" width="9" height="12" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="7" x="3" y="3" rx="1" />
      <g mask={`url(#${maskId})`}>
        <rect className="la-layout-template__wide" width="9" height="7" x="3" y="14" rx="1" />
      </g>
      <rect className="la-layout-template__narrow" width="5" height="7" x="16" y="14" rx="1" />
    </svg>
  )
}

export default LayoutTemplateIcon
