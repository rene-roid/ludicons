import { type SVGProps, useId } from 'react'

export interface WifiCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Range control: the cog is wound back and reels the waves in; then it is cranked forward three hard clicks, and
// each click pumps a new wave out and shoves the others one step farther, until the signal is back at full range.
const css = `
.la-wifi-cog .la-wifi-cog__cog { transform-box: view-box; transform-origin: 18px 18px; }
.la-wifi-cog .la-wifi-cog__big, .la-wifi-cog .la-wifi-cog__mid, .la-wifi-cog .la-wifi-cog__small, .la-wifi-cog .la-wifi-cog__fx-wave-a, .la-wifi-cog .la-wifi-cog__fx-wave-b, .la-wifi-cog .la-wifi-cog__fx-wave-c { transform-box: view-box; transform-origin: 12px 20px; }
.la-wifi-cog .la-wifi-cog__fx-wave-a, .la-wifi-cog .la-wifi-cog__fx-wave-b, .la-wifi-cog .la-wifi-cog__fx-wave-c { opacity: 0; }
.la-wifi-cog:hover .la-wifi-cog__cog, .la-wifi-cog.la-on .la-wifi-cog__cog { animation: la-wifi-cog-crank 1s both; }
.la-wifi-cog:hover .la-wifi-cog__big, .la-wifi-cog.la-on .la-wifi-cog__big { animation: la-wifi-cog-big 1s both; }
.la-wifi-cog:hover .la-wifi-cog__mid, .la-wifi-cog.la-on .la-wifi-cog__mid { animation: la-wifi-cog-mid 1s both; }
.la-wifi-cog:hover .la-wifi-cog__small, .la-wifi-cog.la-on .la-wifi-cog__small { animation: la-wifi-cog-small 1s both; }
.la-wifi-cog:hover .la-wifi-cog__fx-wave-a, .la-wifi-cog.la-on .la-wifi-cog__fx-wave-a { animation: la-wifi-cog-wave-a 1s both; }
.la-wifi-cog:hover .la-wifi-cog__fx-wave-b, .la-wifi-cog.la-on .la-wifi-cog__fx-wave-b { animation: la-wifi-cog-wave-b 1s both; }
.la-wifi-cog:hover .la-wifi-cog__fx-wave-c, .la-wifi-cog.la-on .la-wifi-cog__fx-wave-c { animation: la-wifi-cog-wave-c 1s both; }
@keyframes la-wifi-cog-crank {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30% { transform: rotate(-135deg); animation-timing-function: linear; }
  40% { transform: rotate(-135deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  50% { transform: rotate(-90deg); animation-timing-function: linear; }
  56% { transform: rotate(-90deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  66% { transform: rotate(-45deg); animation-timing-function: linear; }
  72% { transform: rotate(-45deg); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  84%, 100% { transform: none; }
}
@keyframes la-wifi-cog-big {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  2% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  8.25% { opacity: 1; transform: scale(0.929); stroke-width: 2.154; animation-timing-function: linear; }
  14.5% { opacity: 1; transform: scale(0.751); stroke-width: 2.663; animation-timing-function: linear; }
  20.75% { opacity: 1; transform: scale(0.484); stroke-width: 4.135; animation-timing-function: linear; }
  27% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  85.1%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-cog-mid {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  1% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  6% { opacity: 1; transform: scale(0.934); stroke-width: 2.141; animation-timing-function: linear; }
  11% { opacity: 1; transform: scale(0.77); stroke-width: 2.597; animation-timing-function: linear; }
  16% { opacity: 1; transform: scale(0.523); stroke-width: 3.822; animation-timing-function: linear; }
  21% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  85.1%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-cog-small {
  0% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  4.33% { opacity: 1; transform: scale(0.917); stroke-width: 2.181; animation-timing-function: linear; }
  8.67% { opacity: 1; transform: scale(0.711); stroke-width: 2.814; animation-timing-function: linear; }
  13% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: linear; }
  85.1%, 100% { opacity: 1; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-cog-wave-a {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  41% { opacity: 1; transform: scale(0.233); stroke-width: 8.571; animation-timing-function: linear; }
  45.5% { opacity: 1; transform: scale(0.314); stroke-width: 6.362; animation-timing-function: linear; }
  50% { opacity: 1; transform: scale(0.333); stroke-width: 6; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: scale(0.333); stroke-width: 6; animation-timing-function: linear; }
  61.5% { opacity: 1; transform: scale(0.604); stroke-width: 3.314; animation-timing-function: linear; }
  66% { opacity: 1; transform: scale(0.667); stroke-width: 3; animation-timing-function: steps(1, end); }
  73% { opacity: 1; transform: scale(0.667); stroke-width: 3; animation-timing-function: linear; }
  78.5% { opacity: 1; transform: scale(0.937); stroke-width: 2.135; animation-timing-function: linear; }
  84% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-cog-wave-b {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  57% { opacity: 1; transform: scale(0.35); stroke-width: 5.714; animation-timing-function: linear; }
  61.5% { opacity: 1; transform: scale(0.472); stroke-width: 4.241; animation-timing-function: linear; }
  66% { opacity: 1; transform: scale(0.5); stroke-width: 4; animation-timing-function: steps(1, end); }
  73% { opacity: 1; transform: scale(0.5); stroke-width: 4; animation-timing-function: linear; }
  78.5% { opacity: 1; transform: scale(0.905); stroke-width: 2.209; animation-timing-function: linear; }
  84% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@keyframes la-wifi-cog-wave-c {
  0% { opacity: 0; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  73% { opacity: 1; transform: scale(0.7); stroke-width: 2.857; animation-timing-function: linear; }
  78.5% { opacity: 1; transform: scale(0.943); stroke-width: 2.121; animation-timing-function: linear; }
  84% { opacity: 1; transform: none; stroke-width: 2; animation-timing-function: steps(1, end); }
  85%, 100% { opacity: 0; transform: none; stroke-width: 2; }
}
@media (prefers-reduced-motion: reduce) { .la-wifi-cog .la-wifi-cog__cog, .la-wifi-cog .la-wifi-cog__big, .la-wifi-cog .la-wifi-cog__mid, .la-wifi-cog .la-wifi-cog__small, .la-wifi-cog .la-wifi-cog__fx-wave-a, .la-wifi-cog .la-wifi-cog__fx-wave-b, .la-wifi-cog .la-wifi-cog__fx-wave-c { animation: none !important; } }
`

export function WifiCogIcon({ size = 24, animate, className, ...props }: WifiCogIconProps) {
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
      className={`la-wifi-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-wifi-cog-clear-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <circle cx="18" cy="18" r="7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-wifi-cog-clear-${uid})`}>
        <path className="la-wifi-cog__fx-wave-a" d="M2 8.82a15 15 0 0 1 20 0" />
        <path className="la-wifi-cog__fx-wave-b" d="M5 12.859a10 10 0 0 1 14 0" />
        <path className="la-wifi-cog__fx-wave-c" d="M8.5 16.429a5 5 0 0 1 7 0" />
      </g>
      <path className="la-wifi-cog__big" d="M2 8.82a15 15 0 0 1 20 0" />
      <path className="la-wifi-cog__mid" d="M5 12.859a10 10 0 0 1 10.18-2.342" />
      <path className="la-wifi-cog__small" d="M8.5 16.429a5 5 0 0 1 1.998-1.2" />
      <g className="la-wifi-cog__cog">
        <path d="m14.305 19.53.923-.382" />
        <path d="m15.228 16.852-.923-.383" />
        <path d="m16.852 15.228-.383-.923" />
        <path d="m16.852 20.772-.383.924" />
        <path d="m19.148 15.228.383-.923" />
        <path d="m19.53 21.696-.382-.924" />
        <path d="m20.772 16.852.924-.383" />
        <path d="m20.772 19.148.924.383" />
        <circle cx="18" cy="18" r="3" />
      </g>
    </svg>
  )
}

export default WifiCogIcon
