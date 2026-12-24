import { type SVGProps, useId } from 'react'

export interface GlobeBanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Blocked everywhere: the ban sign backs off a little, then grows until its ring is the rim of the whole globe and
// the sign stands across the whole world, slammed shut; it holds, and shrinks back into its corner.
const css = `
.la-globe-ban .la-globe-ban__ban, .la-globe-ban .la-globe-ban__halo { transform-box: view-box; transform-origin: 18px 6px; }
.la-globe-ban:hover .la-globe-ban__ban, .la-globe-ban.la-on .la-globe-ban__ban { animation: la-globe-ban-grow 1.25s both; }
.la-globe-ban:hover .la-globe-ban__halo, .la-globe-ban.la-on .la-globe-ban__halo { animation: la-globe-ban-halo 1.25s both; }
.la-globe-ban:hover .la-globe-ban__world, .la-globe-ban.la-on .la-globe-ban__world { animation: la-globe-ban-thud 1.25s both; }
@keyframes la-globe-ban-grow {
  0% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.4% { transform: translate(0.72px, -0.72px) scale(0.82); stroke-width: 2.44px; animation-timing-function: linear; }
  13.2% { transform: translate(-0.72px, 0.72px) scale(1.18); stroke-width: 1.69px; animation-timing-function: linear; }
  16% { transform: translate(-2.1px, 2.1px) scale(1.52); stroke-width: 1.31px; animation-timing-function: linear; }
  18.8% { transform: translate(-4.08px, 4.08px) scale(2.02); stroke-width: 0.99px; animation-timing-function: linear; }
  21.6% { transform: translate(-6px, 6px) scale(2.5); stroke-width: 0.8px; animation-timing-function: linear; }
  67.2% { transform: translate(-6px, 6px) scale(2.5); stroke-width: 0.8px; animation-timing-function: linear; }
  71.2% { transform: translate(-5.4px, 5.4px) scale(2.35); stroke-width: 0.85px; animation-timing-function: linear; }
  74.8% { transform: translate(-4.08px, 4.08px) scale(2.02); stroke-width: 0.99px; animation-timing-function: linear; }
  78.4% { transform: translate(-2.4px, 2.4px) scale(1.6); stroke-width: 1.25px; animation-timing-function: linear; }
  82% { transform: translate(-0.96px, 0.96px) scale(1.24); stroke-width: 1.61px; animation-timing-function: linear; }
  85.6% { transform: translate(-0.24px, 0.24px) scale(1.06); stroke-width: 1.89px; animation-timing-function: linear; }
  89.2%, 100% { transform: translate(0px, 0px) scale(1); stroke-width: 2px; }
}
@keyframes la-globe-ban-halo {
  0% { transform: translate(0px, 0px) scale(1); stroke-width: 5.4px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.4% { transform: translate(0.72px, -0.72px) scale(0.82); stroke-width: 6.59px; animation-timing-function: linear; }
  13.2% { transform: translate(-0.72px, 0.72px) scale(1.18); stroke-width: 4.58px; animation-timing-function: linear; }
  16% { transform: translate(-2.1px, 2.1px) scale(1.52); stroke-width: 3.54px; animation-timing-function: linear; }
  18.8% { transform: translate(-4.08px, 4.08px) scale(2.02); stroke-width: 2.67px; animation-timing-function: linear; }
  21.6% { transform: translate(-6px, 6px) scale(2.5); stroke-width: 2.16px; animation-timing-function: linear; }
  67.2% { transform: translate(-6px, 6px) scale(2.5); stroke-width: 2.16px; animation-timing-function: linear; }
  71.2% { transform: translate(-5.4px, 5.4px) scale(2.35); stroke-width: 2.3px; animation-timing-function: linear; }
  74.8% { transform: translate(-4.08px, 4.08px) scale(2.02); stroke-width: 2.67px; animation-timing-function: linear; }
  78.4% { transform: translate(-2.4px, 2.4px) scale(1.6); stroke-width: 3.38px; animation-timing-function: linear; }
  82% { transform: translate(-0.96px, 0.96px) scale(1.24); stroke-width: 4.35px; animation-timing-function: linear; }
  85.6% { transform: translate(-0.24px, 0.24px) scale(1.06); stroke-width: 5.09px; animation-timing-function: linear; }
  89.2%, 100% { transform: translate(0px, 0px) scale(1); stroke-width: 5.4px; }
}
@keyframes la-globe-ban-thud {
  0% { transform: none; animation-timing-function: steps(1, end); }
  20.96% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8% { transform: translate(0px, 0.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.4%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-globe-ban .la-globe-ban__ban, .la-globe-ban .la-globe-ban__halo, .la-globe-ban .la-globe-ban__world { animation: none !important; } }
`

export function GlobeBanIcon({ size = 24, animate, className, ...props }: GlobeBanIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-globe-ban${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-globe-ban-ban-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <g className="la-globe-ban__halo" stroke="#000" fill="none" strokeWidth={5.4}>
            <circle cx="18" cy="6" r="4" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <g className="la-globe-ban__world">
        <g mask={`url(#la-globe-ban-ban-${uid})`}>
          <path d="M12 22a14.48 14.48 0 0 1-4.008-10C7.993 9.136 9 5.258 11 2.05A10 10 0 0 0 12 22" />
          <path d="M15.86 14a14.5 14.5 0 0 1-3.859 8 10 10 0 0 0 9.949-9" />
          <path d="M2 12h10.5" />
        </g>
        <g className="la-globe-ban__ban">
          <path d="m15.172 3.172 5.656 5.656" />
          <circle cx="18" cy="6" r="4" />
        </g>
      </g>
    </svg>
  )
}

export default GlobeBanIcon
