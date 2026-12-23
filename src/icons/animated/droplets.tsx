import { type SVGProps, useId } from 'react'

export interface DropletsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Drip, drip (droplet's drip, twice): the small drop is drawn up to a bead, swells, falls, splats and fills out, and the big one
// does the same a beat behind it. A whole big drop stands in while they move, hidden wherever the small one is in front of it.
const css = `
.la-droplets .la-droplets__fx-drop { opacity: 0; }
.la-droplets .la-droplets__small, .la-droplets .la-droplets__shade { transform-box: view-box; transform-origin: 7px 16.3px; }
.la-droplets .la-droplets__fx-drop { transform-box: view-box; transform-origin: 14px 22px; }
.la-droplets:hover .la-droplets__small, .la-droplets.la-on .la-droplets__small { animation: la-droplets-drip-small 1.2s both; }
.la-droplets:hover .la-droplets__big, .la-droplets.la-on .la-droplets__big { animation: la-droplets-hide 1.2s steps(1, end) both; }
.la-droplets:hover .la-droplets__shade, .la-droplets.la-on .la-droplets__shade { animation: la-droplets-drip-shade 1.2s both; }
.la-droplets:hover .la-droplets__fx-drop, .la-droplets.la-on .la-droplets__fx-drop { animation: la-droplets-show 1.2s steps(1, end) both, la-droplets-drip-big 1.2s both; }
@keyframes la-droplets-hide {
  0% { opacity: 1; }
  1% { opacity: 0; }
  97%, 100% { opacity: 1; }
}
@keyframes la-droplets-show {
  0% { opacity: 0; }
  1% { opacity: 1; }
  97%, 100% { opacity: 0; }
}
@keyframes la-droplets-drip-small {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  8% { transform: translateY(-3.19px) scale(0.71); stroke-width: 2.82; animation-timing-function: cubic-bezier(.2, .3, .55, 1); }
  16% { transform: translateY(-6.38px) scale(0.42); stroke-width: 4.76; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 32% { transform: translateY(-5.50px) scale(0.5); stroke-width: 4.00; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  42% { transform: scale(0.460, 0.550); stroke-width: 4.00; animation-timing-function: ease-out; }
  48% { transform: scale(0.700, 0.400); stroke-width: 4.00; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  58.4% { transform: scale(.88, .74); stroke-width: 2.50; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  74%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-droplets-drip-shade {
  0% { transform: none; stroke-width: 5.6; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  8% { transform: translateY(-3.19px) scale(0.71); stroke-width: 3.38; animation-timing-function: cubic-bezier(.2, .3, .55, 1); }
  16% { transform: translateY(-6.38px) scale(0.42); stroke-width: 5.71; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28%, 32% { transform: translateY(-5.50px) scale(0.5); stroke-width: 4.80; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  42% { transform: scale(0.460, 0.550); stroke-width: 4.80; animation-timing-function: ease-out; }
  48% { transform: scale(0.700, 0.400); stroke-width: 4.80; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  58.4% { transform: scale(.88, .74); stroke-width: 3.00; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  74% { transform: none; stroke-width: 3.4; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; stroke-width: 5.6; }
}
@keyframes la-droplets-drip-big {
  0%, 8% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.45, 0, .8, .7); }
  18% { transform: translateY(-6.27px) scale(0.67); stroke-width: 2.99; animation-timing-function: cubic-bezier(.2, .3, .55, 1); }
  28% { transform: translateY(-12.54px) scale(0.34); stroke-width: 5.88; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42%, 47% { transform: translateY(-10.64px) scale(0.44); stroke-width: 4.55; animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  60% { transform: scale(0.405, 0.484); stroke-width: 4.55; animation-timing-function: ease-out; }
  66% { transform: scale(0.616, 0.352); stroke-width: 4.55; animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  76.8% { transform: scale(.88, .74); stroke-width: 2.50; animation-timing-function: cubic-bezier(.2, .4, .4, 1); }
  93%, 100% { transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-droplets .la-droplets__small, .la-droplets .la-droplets__big, .la-droplets .la-droplets__shade, .la-droplets .la-droplets__fx-drop { animation: none !important; } }
`

export function DropletsIcon({ size = 24, animate, className, ...props }: DropletsIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-droplets-behind-${uid}`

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
      className={`la-droplets${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the big drop is hidden behind the small one, with a gap round it that opens up as they come to rest */}
        <mask id={behindId} maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28">
          <rect x="-2" y="-2" width="28" height="28" fill="white" />
          <path className="la-droplets__shade" d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" fill="black" stroke="black" />
        </mask>
      </defs>
      <path className="la-droplets__big" d="M12.56 6.6A11 11 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
      <g mask={`url(#${behindId})`}>
        <path className="la-droplets__fx-drop" d="M14 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S7 13 7 15a7 7 0 0 0 7 7" />
      </g>
      <path className="la-droplets__small" d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05" />
    </svg>
  )
}

export default DropletsIcon
