import { type SVGProps, useId } from 'react'

export interface ServerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Handling a request: it runs in at the top rack, which lights up solid, drops down the link into the lower one, and
// all the lights blink back and forth while they work on it; then it runs out the way it came in.
const css = `
.la-server__fx-on { opacity: 0; }
.la-server__fx-link { opacity: 0; }
.la-server:hover .la-server__fx-on, .la-server.la-on .la-server__fx-on { animation: la-server-on 1.15s both; }
.la-server:hover .la-server__load1, .la-server.la-on .la-server__load1 { animation: la-server-load1 1.15s both; }
.la-server:hover .la-server__load2, .la-server.la-on .la-server__load2 { animation: la-server-load2 1.15s both; }
.la-server:hover .la-server__a, .la-server.la-on .la-server__a { animation: la-server-a 1.15s both; }
.la-server:hover .la-server__b, .la-server.la-on .la-server__b { animation: la-server-b 1.15s both; }
.la-server:hover .la-server__led1, .la-server.la-on .la-server__led1 { animation: la-server-led1 1.15s both; }
.la-server:hover .la-server__led2, .la-server.la-on .la-server__led2 { animation: la-server-led2 1.15s both; }
.la-server:hover .la-server__fx-link, .la-server.la-on .la-server__fx-link { animation: la-server-link 1.15s both; }
@keyframes la-server-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4% { opacity: 1; animation-timing-function: steps(1, end); }
  92% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-server-load1 {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  4% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { transform: none; }
  68% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  80% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-load2 {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  24% { transform: translateX(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: none; }
  80% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  96%, 100% { transform: none; }
}
@keyframes la-server-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  20.5% { opacity: 0; animation-timing-function: steps(1, end); }
  27% { opacity: 1; animation-timing-function: steps(1, end); }
  33.5% { opacity: 0; animation-timing-function: steps(1, end); }
  40% { opacity: 1; animation-timing-function: steps(1, end); }
  46.5% { opacity: 0; animation-timing-function: steps(1, end); }
  53% { opacity: 1; animation-timing-function: steps(1, end); }
  59.5% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  20.5% { opacity: 1; animation-timing-function: steps(1, end); }
  27% { opacity: 0; animation-timing-function: steps(1, end); }
  33.5% { opacity: 1; animation-timing-function: steps(1, end); }
  40% { opacity: 0; animation-timing-function: steps(1, end); }
  46.5% { opacity: 1; animation-timing-function: steps(1, end); }
  53% { opacity: 0; animation-timing-function: steps(1, end); }
  59.5% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-led1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6.2% { opacity: 0; animation-timing-function: steps(1, end); }
  70.6% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-led2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  28.5% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-link {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  13% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  28% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server .la-server__fx-on, .la-server .la-server__load1, .la-server .la-server__load2, .la-server .la-server__a, .la-server .la-server__b, .la-server .la-server__led1, .la-server .la-server__led2, .la-server .la-server__fx-link { animation: none !important; } }
`

export function ServerIcon({ size = 24, animate, className, ...props }: ServerIconProps) {
  const id = `la-server-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}><rect className="la-server__load1" x="0" y="0" width="24" height="12" /></clipPath>
        <clipPath id={`${id}-bottom`}><rect className="la-server__load2" x="0" y="12" width="24" height="12" /></clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle className="la-server__a" cx="6" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__b" cx="10" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__a" cx="14" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__b" cx="18" cy="6" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__b" cx="6" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__a" cx="10" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__b" cx="14" cy="18" r="1.3" fill="#000" stroke="none" />
          <circle className="la-server__a" cx="18" cy="18" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line className="la-server__led1" x1="6" x2="6.01" y1="6" y2="6" />
      <line className="la-server__led2" x1="6" x2="6.01" y1="18" y2="18" />
      <path className="la-server__fx-link" strokeWidth={3} d="M18 10v4" />
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-top)`}><path className="la-server__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" /></g>
        <g clipPath={`url(#${id}-bottom)`}><path className="la-server__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" /></g>
      </g>
    </svg>
  )
}

export default ServerIcon
