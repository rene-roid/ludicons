import { type SVGProps, useId } from 'react'

export interface ServerCrashIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Down: the racks are running lit while the bolt draws itself up; it strikes down through them, they jolt, and the
// power runs out of both racks from the top until they are dark.
const css = `
.la-server-crash .la-server-crash__fx-on { opacity: 0; }
.la-server-crash:hover .la-server-crash__bolt, .la-server-crash.la-on .la-server-crash__bolt { animation: la-server-crash-bolt 1s both; }
.la-server-crash:hover .la-server-crash__jolt, .la-server-crash.la-on .la-server-crash__jolt { animation: la-server-crash-jolt 1s both; }
.la-server-crash:hover .la-server-crash__fx-on, .la-server-crash.la-on .la-server-crash__fx-on { animation: la-server-crash-fx-on 1s both; }
.la-server-crash:hover .la-server-crash__load-a, .la-server-crash.la-on .la-server-crash__load-a { animation: la-server-crash-load-a 1s both; }
.la-server-crash:hover .la-server-crash__load-b, .la-server-crash.la-on .la-server-crash__load-b { animation: la-server-crash-load-b 1s both; }
.la-server-crash:hover .la-server-crash__drop-a, .la-server-crash.la-on .la-server-crash__drop-a { animation: la-server-crash-drop-a 1s both; }
.la-server-crash:hover .la-server-crash__drop-b, .la-server-crash.la-on .la-server-crash__drop-b { animation: la-server-crash-drop-b 1s both; }
@keyframes la-server-crash-bolt {
  0%, 4% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  25% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: steps(1, end); }
  33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.72; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  43%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-server-crash-jolt {
  0%, 41% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  45.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-server-crash-fx-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-server-crash-load-a {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  2% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-crash-load-b {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  6% { transform: translateX(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-crash-drop-a {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  84%, 100% { transform: none; }
}
@keyframes la-server-crash-drop-b {
  0%, 46% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  81% { transform: translateY(11px); animation-timing-function: steps(1, end); }
  84%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server-crash .la-server-crash__bolt, .la-server-crash .la-server-crash__jolt, .la-server-crash .la-server-crash__fx-on, .la-server-crash .la-server-crash__load-a, .la-server-crash .la-server-crash__load-b, .la-server-crash .la-server-crash__drop-a, .la-server-crash .la-server-crash__drop-b { animation: none !important; } }
`

export function ServerCrashIcon({ size = 24, animate, className, ...props }: ServerCrashIconProps) {
  const id = `la-server-crash-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-server-crash${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-top`}>
          <rect className="la-server-crash__load-a" width="24" height="12" />
        </clipPath>
        <clipPath id={`${id}-bottom`}>
          <rect className="la-server-crash__load-b" y="12" width="24" height="12" />
        </clipPath>
        <clipPath id={`${id}-level-a`}>
          <rect className="la-server-crash__drop-a" width="24" height="11" />
        </clipPath>
        <clipPath id={`${id}-level-b`}>
          <rect className="la-server-crash__drop-b" y="13" width="24" height="11" />
        </clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-server-crash__bolt" pathLength={1} stroke="#000" strokeWidth="5.5" d="m13 6-4 6h6l-4 6" />
        </mask>
      </defs>
      <g className="la-server-crash__jolt">
        <path d="M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
        <path d="M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" />
        <path d="M6 6h.01" />
        <path d="M6 18h.01" />
        <g mask={`url(#${id}-face)`}>
          <g clipPath={`url(#${id}-top)`}>
            <g clipPath={`url(#${id}-level-a)`}>
              <path className="la-server-crash__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
            </g>
          </g>
          <g clipPath={`url(#${id}-bottom)`}>
            <g clipPath={`url(#${id}-level-b)`}>
              <path className="la-server-crash__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
            </g>
          </g>
        </g>
      </g>
      <path className="la-server-crash__bolt" pathLength={1} d="m13 6-4 6h6l-4 6" />
    </svg>
  )
}

export default ServerCrashIcon
