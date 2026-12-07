import type { SVGProps } from 'react'

export interface BriefcaseMedicalIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Emergency: the doctor's bag is carried in like briefcase (grabbed, lifted, swung from the hand, set down with a
// thud); once it has landed the cross flashes twice like an ambulance light, big on each flash, and eases back.
const css = `
.la-briefcase-medical__land { transform-box: view-box; transform-origin: 12px 21px; }
.la-briefcase-medical__carry { transform-box: view-box; transform-origin: 12px 2px; }
.la-briefcase-medical__cross { transform-box: fill-box; transform-origin: center; }
.la-briefcase-medical:hover .la-briefcase-medical__carry, .la-briefcase-medical.la-on .la-briefcase-medical__carry { animation: la-briefcase-medical-carry 1.45s both; }
.la-briefcase-medical:hover .la-briefcase-medical__land, .la-briefcase-medical.la-on .la-briefcase-medical__land { animation: la-briefcase-medical-land 1.45s both; }
.la-briefcase-medical:hover .la-briefcase-medical__blink, .la-briefcase-medical.la-on .la-briefcase-medical__blink { animation: la-briefcase-medical-blink 1.45s steps(1, end) both; }
.la-briefcase-medical:hover .la-briefcase-medical__cross, .la-briefcase-medical.la-on .la-briefcase-medical__cross { animation: la-briefcase-medical-flash 1.45s both; }
@keyframes la-briefcase-medical-carry {
  0% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  9.66% { transform: rotate(-3deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  21.38% { transform: rotate(9.5deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  33.1% { transform: rotate(-7deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  43.45% { transform: rotate(4deg) scale(.86); stroke-width: 2.33px; animation-timing-function: ease-in-out; }
  52.41% { transform: scale(.86); stroke-width: 2.33px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.34%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-briefcase-medical-land {
  0%, 60.34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.45% { transform: scale(1.03, .93); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  75.86%, 100% { transform: none; }
}
@keyframes la-briefcase-medical-blink {
  0% { opacity: 1; }
  63% { opacity: 0; }
  67% { opacity: 1; }
  72% { opacity: 0; }
  76%, 100% { opacity: 1; }
}
@keyframes la-briefcase-medical-flash {
  0%, 66% { transform: none; stroke-width: 2px; }
  67%, 77% { transform: scale(1.4); stroke-width: 1.43px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-briefcase-medical .la-briefcase-medical__carry, .la-briefcase-medical .la-briefcase-medical__land, .la-briefcase-medical .la-briefcase-medical__blink, .la-briefcase-medical .la-briefcase-medical__cross { animation: none !important; } }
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
      <g className="la-briefcase-medical__land">
        <g className="la-briefcase-medical__carry">
          <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
          <path d="M18 6v14" />
          <path d="M6 6v14" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
          <g className="la-briefcase-medical__blink">
            <g className="la-briefcase-medical__cross">
              <path d="M12 11v4" />
              <path d="M14 13h-4" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default BriefcaseMedicalIcon
