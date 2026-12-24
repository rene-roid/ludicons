import { type SVGProps, useId } from 'react'

export interface ServerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Handling a request: the top rack lights up from the left and the lower one from the right, a white load light
// runs across each of them and back, and they go quiet again the way the request was going.
const css = `
.la-server .la-server__fx-on { opacity: 0; }
.la-server:hover .la-server__fx-on, .la-server.la-on .la-server__fx-on { animation: la-server-fx-on 1.05s both; }
.la-server:hover .la-server__load-a, .la-server.la-on .la-server__load-a { animation: la-server-load-a 1.05s both; }
.la-server:hover .la-server__load-b, .la-server.la-on .la-server__load-b { animation: la-server-load-b 1.05s both; }
.la-server:hover .la-server__work-a, .la-server.la-on .la-server__work-a { animation: la-server-work-a 1.05s both; }
.la-server:hover .la-server__work-b, .la-server.la-on .la-server__work-b { animation: la-server-work-b 1.05s both; }
@keyframes la-server-fx-on {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.9% { opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; }
}
@keyframes la-server-load-a {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  1.9% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20% { transform: none; animation-timing-function: steps(1, end); }
  62.86% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.71% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-load-b {
  0% { transform: translateX(23px); animation-timing-function: steps(1, end); }
  10.48% { transform: translateX(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57% { transform: none; animation-timing-function: steps(1, end); }
  72.38% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-work-a {
  0%, 19.05% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.86% { transform: translateX(6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.62%, 100% { transform: none; }
}
@keyframes la-server-work-b {
  0%, 19.05% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.86% { transform: translateX(-6px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.62%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-server .la-server__fx-on, .la-server .la-server__load-a, .la-server .la-server__load-b, .la-server .la-server__work-a, .la-server .la-server__work-b { animation: none !important; } }
`

export function ServerIcon({ size = 24, animate, className, ...props }: ServerIconProps) {
  const id = `la-server-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-top`}>
          <rect className="la-server__load-a" width="24" height="12" />
        </clipPath>
        <clipPath id={`${id}-bottom`}>
          <rect className="la-server__load-b" y="12" width="24" height="12" />
        </clipPath>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth="2.6">
            <path className="la-server__work-a" d="M10.5 6h1.5" />
            <path className="la-server__work-b" d="M16.5 18h1.5" />
          </g>
        </mask>
      </defs>
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
      <g mask={`url(#${id}-face)`}>
        <g clipPath={`url(#${id}-top)`}>
          <path className="la-server__fx-on" fill="currentColor" stroke="none" d="M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        </g>
        <g clipPath={`url(#${id}-bottom)`}>
          <path className="la-server__fx-on" fill="currentColor" stroke="none" d="M4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default ServerIcon
