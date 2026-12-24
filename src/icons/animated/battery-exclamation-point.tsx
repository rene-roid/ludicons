import { useId, type SVGProps } from 'react'

export interface BatteryExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Battery warning: the last bit of charge, up to the exclamation mark, shows solid and runs out to the left until the
// battery is empty, and the mark hops up and lands: attention.
const css = `
.la-battery-exclamation-point .la-battery-exclamation-point__fx-charge { opacity: 0; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__fx-charge, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__fx-charge { animation: la-battery-exclamation-point-charge 1.1s both; }
.la-battery-exclamation-point:hover .la-battery-exclamation-point__mark, .la-battery-exclamation-point.la-on .la-battery-exclamation-point__mark { animation: la-battery-exclamation-point-mark 1.1s both; }
@keyframes la-battery-exclamation-point-charge {
  0% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 28% { opacity: 1; transform: translateX(-10.8px); animation-timing-function: cubic-bezier(.45, 0, .4, 1); }
  60% { opacity: 1; transform: translateX(-16.5px); animation-timing-function: steps(1, end); }
  60.1%, 100% { opacity: 0; transform: translateX(-16.5px); }
}
@keyframes la-battery-exclamation-point-mark {
  0%, 52% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68% { transform: translateY(-3.5px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  80% { transform: translateY(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-exclamation-point .la-battery-exclamation-point__fx-charge, .la-battery-exclamation-point .la-battery-exclamation-point__mark { animation: none !important; } }
`

export function BatteryExclamationPointIcon({ size = 24, animate, className, ...props }: BatteryExclamationPointIconProps) {
  const id = `la-battery-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-battery-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-cell`}>
          <rect x="2.4" y="6.4" width="15.2" height="11.2" rx="1.6" fill="#fff" stroke="none" />
        </clipPath>
        <mask id={`${id}-sign`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-battery-exclamation-point__mark" stroke="#000" d="M10 16h.01M10 8v4" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g clipPath={`url(#${id}-cell)`}>
            <path className="la-battery-exclamation-point__fx-charge" fill="#000" stroke="none" d="M2 6h16v12H2z" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-dry)`}>
        <g className="la-battery-exclamation-point__mark">
          <path d="M10 16h.01" />
          <path d="M10 8v4" />
        </g>
      </g>
      <g clipPath={`url(#${id}-cell)`}>
        <g mask={`url(#${id}-sign)`}>
          <path className="la-battery-exclamation-point__fx-charge" fill="currentColor" stroke="none" d="M2 6h16v12H2z" />
        </g>
      </g>
      <path d="M14 6h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" />
      <path d="M22 14v-4" />
      <path d="M6 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" />
    </svg>
  )
}

export default BatteryExclamationPointIcon
