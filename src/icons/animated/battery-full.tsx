import type { SVGProps } from 'react'

export interface BatteryFullIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Fully charged: the three bars swell one after another until they meet in one solid charge from wall to wall,
// the terminal lights up, and the charge parts into its three bars again.
const css = `
.la-battery-full .la-battery-full__fx-one, .la-battery-full .la-battery-full__fx-two, .la-battery-full .la-battery-full__fx-three { opacity: 0; transform: scale(.45, .6); transform-box: view-box; }
.la-battery-full .la-battery-full__fx-one { transform-origin: 6px 12px; }
.la-battery-full .la-battery-full__fx-two { transform-origin: 10px 12px; }
.la-battery-full .la-battery-full__fx-three { transform-origin: 14px 12px; }
.la-battery-full .la-battery-full__terminal { transform-box: fill-box; transform-origin: center; }
.la-battery-full:hover .la-battery-full__fx-one, .la-battery-full.la-on .la-battery-full__fx-one { animation: la-battery-full-one .95s both; }
.la-battery-full:hover .la-battery-full__fx-two, .la-battery-full.la-on .la-battery-full__fx-two { animation: la-battery-full-two .95s both; }
.la-battery-full:hover .la-battery-full__fx-three, .la-battery-full.la-on .la-battery-full__fx-three { animation: la-battery-full-three .95s both; }
.la-battery-full:hover .la-battery-full__terminal, .la-battery-full.la-on .la-battery-full__terminal { animation: la-battery-full-light .95s both; }
@keyframes la-battery-full-one {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  2.11% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  16.84%, 69.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  91.68%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@keyframes la-battery-full-two {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  14.74% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  29.47%, 69.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  91.68%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@keyframes la-battery-full-three {
  0% { opacity: 0; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  27.37% { opacity: 1; transform: scale(.45, .6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.11%, 69.47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.58% { opacity: 1; transform: scale(.45, .6); animation-timing-function: steps(1, end); }
  91.68%, 100% { opacity: 0; transform: scale(.45, .6); }
}
@keyframes la-battery-full-light {
  0% { transform: none; stroke-width: 2px; animation-timing-function: linear; }
  40% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.53%, 69.47% { transform: scaleY(1.7); stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.63%, 100% { transform: none; stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-battery-full .la-battery-full__fx-one, .la-battery-full .la-battery-full__fx-two, .la-battery-full .la-battery-full__fx-three, .la-battery-full .la-battery-full__terminal { animation: none !important; } }
`

export function BatteryFullIcon({ size = 24, animate, className, ...props }: BatteryFullIconProps) {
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
      className={`la-battery-full${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M10 10v4" />
      <path d="M14 10v4" />
      <path className="la-battery-full__terminal" d="M22 14v-4" />
      <path d="M6 10v4" />
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path className="la-battery-full__fx-one" fill="currentColor" stroke="none" d="M3 7h5v10H3z" />
      <path className="la-battery-full__fx-two" fill="currentColor" stroke="none" d="M8 7h4v10H8z" />
      <path className="la-battery-full__fx-three" fill="currentColor" stroke="none" d="M12 7h5v10h-5z" />
    </svg>
  )
}

export default BatteryFullIcon
