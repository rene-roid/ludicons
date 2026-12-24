import { useId } from 'react'
import type { SVGProps } from 'react'

export interface ZapIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// One clean strike: the charge shoots down the bolt from its top to its tip, the bolt jolts as it hits, glows solid
// for a moment, and the charge runs out through the tip.
const css = `
.la-zap .la-zap__fx-charge { opacity: 0; }
.la-zap:hover .la-zap__bolt, .la-zap.la-on .la-zap__bolt { animation: la-zap-bolt 0.85s both; }
.la-zap:hover .la-zap__fx-charge, .la-zap.la-on .la-zap__fx-charge { animation: la-zap-fx-charge 0.85s both; }
@keyframes la-zap-bolt {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.59% { transform: translate(0px, -0.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  29.41% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.59%, 100% { transform: none; }
}
@keyframes la-zap-fx-charge {
  0%, 8.24% { opacity: 1; transform: translate(0px, -25px); animation-timing-function: cubic-bezier(.5, 0, .8, .7); }
  29.41%, 54.12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.29% { opacity: 1; transform: translate(0px, 25px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 25px); }
}
@media (prefers-reduced-motion: reduce) { .la-zap .la-zap__bolt, .la-zap .la-zap__fx-charge { animation: none !important; } }
`

export function ZapIcon({ size = 24, animate, className, ...props }: ZapIconProps) {
  const id = `la-zap-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-zap${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-bolt`}>
          <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        </clipPath>
      </defs>
      <g className="la-zap__bolt">
        <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
        <g clipPath={`url(#${id}-bolt)`}>
          <path className="la-zap__fx-charge" fill="currentColor" stroke="none" d="M0 4 24-4v26L0 28z" />
        </g>
      </g>
    </svg>
  )
}

export default ZapIcon
