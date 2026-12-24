import { type SVGProps, useId } from 'react'

export interface CloudSunIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sun goes in and comes out: its rays draw in and it sinks down behind the cloud, then it rises again into its
// place and the rays shoot out one after another, from left to right.
const css = `
.la-cloud-sun:hover .la-cloud-sun__sun, .la-cloud-sun.la-on .la-cloud-sun__sun { animation: la-cloud-sun-sun 1.1s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-tl, .la-cloud-sun.la-on .la-cloud-sun__ray-tl { animation: la-cloud-sun-ray-tl 1.1s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-t, .la-cloud-sun.la-on .la-cloud-sun__ray-t { animation: la-cloud-sun-ray-t 1.1s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-tr, .la-cloud-sun.la-on .la-cloud-sun__ray-tr { animation: la-cloud-sun-ray-tr 1.1s both; }
.la-cloud-sun:hover .la-cloud-sun__ray-r, .la-cloud-sun.la-on .la-cloud-sun__ray-r { animation: la-cloud-sun-ray-r 1.1s both; }
@keyframes la-cloud-sun-sun {
  0%, 5.45% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  30.91%, 37.27% { transform: translate(-5px, 5.5px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  72.73%, 100% { transform: none; }
}
@keyframes la-cloud-sun-ray-tl {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  11.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  58.18% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  76.36%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-t {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  11.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  63.64% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  81.82%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-tr {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  11.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  12% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  69.09% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  87.27%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-sun-ray-r {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  11.82% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  12% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  74.55% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  92.73%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-sun .la-cloud-sun__sun, .la-cloud-sun .la-cloud-sun__ray-tl, .la-cloud-sun .la-cloud-sun__ray-t, .la-cloud-sun .la-cloud-sun__ray-tr, .la-cloud-sun .la-cloud-sun__ray-r { animation: none !important; } }
`

export function CloudSunIcon({ size = 24, animate, className, ...props }: CloudSunIconProps) {
  const id = `la-cloud-sun-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cloud-sun${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-behind`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth={4.4} d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
        </mask>
      </defs>
      <path className="la-cloud-sun__ray-t" pathLength={1} d="M12 2v2" />
      <path className="la-cloud-sun__ray-tl" pathLength={1} d="m4.93 4.93 1.41 1.41" />
      <path className="la-cloud-sun__ray-r" pathLength={1} d="M20 12h2" />
      <path className="la-cloud-sun__ray-tr" pathLength={1} d="m19.07 4.93-1.41 1.41" />
      <g mask={`url(#${id}-behind)`}>
        <path className="la-cloud-sun__sun" d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />
      </g>
      <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />
    </svg>
  )
}

export default CloudSunIcon
