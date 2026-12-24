import { type SVGProps, useId } from 'react'

export interface ServerNasIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Reading from storage: the box lights up from the left with its drives shining white, the three drives lift in
// their bays one after another, and the light runs out at the other side.
const css = `
.la-server-nas .la-server-nas__fx-on { opacity: 0; }
.la-server-nas:hover .la-server-nas__fx-on, .la-server-nas.la-on .la-server-nas__fx-on { animation: la-server-nas-fx-on 1.05s both; }
.la-server-nas:hover .la-server-nas__load, .la-server-nas.la-on .la-server-nas__load { animation: la-server-nas-load 1.05s both; }
.la-server-nas:hover .la-server-nas__drive-a, .la-server-nas.la-on .la-server-nas__drive-a { animation: la-server-nas-drive-a 1.05s both; }
.la-server-nas:hover .la-server-nas__drive-b, .la-server-nas.la-on .la-server-nas__drive-b { animation: la-server-nas-drive-b 1.05s both; }
.la-server-nas:hover .la-server-nas__drive-c, .la-server-nas.la-on .la-server-nas__drive-c { animation: la-server-nas-drive-c 1.05s both; }
@keyframes la-server-nas-fx-on {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.14%, 100% { opacity: 0; }
}
@keyframes la-server-nas-load {
  0%, 1.9% { transform: translate(-23px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.71%, 70.48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { transform: translate(23px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-nas-drive-a {
  0%, 24.76% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  37.14% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.19%, 100% { transform: none; }
}
@keyframes la-server-nas-drive-b {
  0%, 34.29% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  46.67% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  65.71%, 100% { transform: none; }
}
@keyframes la-server-nas-drive-c {
  0%, 43.81% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56.19% { transform: translate(0px, -2px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  75.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server-nas .la-server-nas__fx-on, .la-server-nas .la-server-nas__load, .la-server-nas .la-server-nas__drive-a, .la-server-nas .la-server-nas__drive-b, .la-server-nas .la-server-nas__drive-c { animation: none !important; } }
`

export function ServerNasIcon({ size = 24, animate, className, ...props }: ServerNasIconProps) {
  const id = `la-server-nas-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-server-nas${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-load`}>
          <rect className="la-server-nas__load" x="1" y="3" width="22" height="18" />
        </clipPath>
        <mask id={`${id}-bare`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-server-nas__fx-on">
            <rect className="la-server-nas__load" x="1" y="3" width="22" height="18" fill="#000" stroke="none" />
          </g>
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path className="la-server-nas__drive-a" d="M10 16V8" />
            <path className="la-server-nas__drive-b" d="M14 16V8" />
            <path className="la-server-nas__drive-c" d="M18 16V8" />
            <path d="M6 12h.01" />
            <path d="M6 16h.01" />
          </g>
        </mask>
      </defs>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <g mask={`url(#${id}-bare)`}>
        <path className="la-server-nas__drive-a" d="M10 16V8" />
        <path className="la-server-nas__drive-b" d="M14 16V8" />
        <path className="la-server-nas__drive-c" d="M18 16V8" />
        <path d="M6 12h.01" />
        <path d="M6 16h.01" />
      </g>
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-load)`}>
          <path className="la-server-nas__fx-on" fill="currentColor" stroke="none" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default ServerNasIcon
