import { type SVGProps, useId } from 'react'

export interface SunsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Night falls: the arrow pushes the sun down behind the horizon and goes under with it; a fat crescent moon comes up over the
// empty land and a star flares beside it, twinkles, and goes out; the moon sinks and the sun is back for one more evening.
const css = `
.la-sunset .la-sunset__fx-moon, .la-sunset .la-sunset__fx-star { opacity: 0; }
.la-sunset .la-sunset__arrow { transform-box: view-box; transform-origin: 12px 2px; }
.la-sunset .la-sunset__fx-star { transform-box: view-box; transform-origin: 18.3px 6.2px; }
.la-sunset:hover .la-sunset__arrow, .la-sunset.la-on .la-sunset__arrow { animation: la-sunset-arrow 1.3s both; }
.la-sunset:hover .la-sunset__sun, .la-sunset.la-on .la-sunset__sun { animation: la-sunset-sun 1.3s both; }
.la-sunset:hover .la-sunset__fx-moon, .la-sunset.la-on .la-sunset__fx-moon { animation: la-sunset-moon 1.3s both; }
.la-sunset:hover .la-sunset__fx-star, .la-sunset.la-on .la-sunset__fx-star { animation: la-sunset-star 1.3s both; }
@keyframes la-sunset-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  6.9% { transform: translate(0px, -1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.1% { transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  80.8% { transform: scale(0.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sunset-sun {
  0% { transform: none; animation-timing-function: steps(1, end); }
  11.5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  23.1% { transform: translate(0px, 13px); animation-timing-function: steps(1, end); }
  80.8% { transform: translate(0px, 13px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  98.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-sunset-moon {
  0% { opacity: 0; transform: translate(0px, 15px); animation-timing-function: steps(1, end); }
  23.1% { opacity: 1; transform: translate(0px, 15px); animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  43.1% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  69.2% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  80.7% { opacity: 1; transform: translate(0px, 15px); animation-timing-function: steps(1, end); }
  80.8% { opacity: 0; transform: translate(0px, 15px); }
  100% { opacity: 0; transform: translate(0px, 15px); }
}
@keyframes la-sunset-star {
  0% { opacity: 0; transform: rotate(-45deg) scale(0.1); animation-timing-function: steps(1, end); }
  41.5% { opacity: 1; transform: rotate(-45deg) scale(0.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.8% { opacity: 1; transform: rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.9% { opacity: 1; transform: rotate(0deg) scale(0.55); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  63.1% { opacity: 1; transform: rotate(0deg) scale(1); animation-timing-function: steps(1, end); }
  67.7% { opacity: 1; transform: rotate(0deg) scale(1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.8% { opacity: 0; transform: rotate(45deg) scale(0.1); }
  100% { opacity: 0; transform: rotate(45deg) scale(0.1); }
}
@media (prefers-reduced-motion: reduce) { .la-sunset .la-sunset__arrow, .la-sunset .la-sunset__sun, .la-sunset .la-sunset__fx-moon, .la-sunset .la-sunset__fx-star { animation: none !important; } }
`

export function SunsetIcon({ size = 24, animate, className, ...props }: SunsetIconProps) {
  const id = `la-sunset-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-sunset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-sky`}>
          <rect x="-1" y="-1" width="26" height="21" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-sky)`}>
        <g className="la-sunset__arrow">
          <path d="M12 9V3" />
          <path d="m15 6-3 3-3-3" />
        </g>
        <g className="la-sunset__sun">
          <path d="M16 17a4 4 0 0 0-8 0" />
          <path d="m19.07 9.93-1.41 1.41" />
          <path d="M2 17h2" />
          <path d="M20 17h2" />
          <path d="m4.93 9.93 1.41 1.41" />
        </g>
        <path className="la-sunset__fx-moon" fill="currentColor" stroke="none" d="M9.2 4.6A6.6 6.6 0 1 0 16.6 13.6A6 6 0 0 1 9.2 4.6Z" />
      </g>
      <path className="la-sunset__fx-star" fill="currentColor" stroke="none" d="M18.3 2.2C18.7 5 19.5 5.8 22.3 6.2C19.5 6.6 18.7 7.4 18.3 10.2C17.9 7.4 17.1 6.6 14.3 6.2C17.1 5.8 17.9 5 18.3 2.2Z" />
      <path d="M22 21H2" />
    </svg>
  )
}

export default SunsetIcon
