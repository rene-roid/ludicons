import type { SVGProps } from 'react'

export interface CloudHailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hail comes down hard: column after column, left, middle, right, a stone shoots out of the cloud onto the ground, bounces back up,
// big as a marble, and drops again; the next one grows out of the cloud once it has landed.
const css = `
.la-cloud-hail .la-cloud-hail__stone-l { transform-box: view-box; transform-origin: 8px 20px; }
.la-cloud-hail .la-cloud-hail__stone-m { transform-box: view-box; transform-origin: 12px 22px; }
.la-cloud-hail .la-cloud-hail__stone-r { transform-box: view-box; transform-origin: 16px 20px; }
.la-cloud-hail:hover .la-cloud-hail__streak-l, .la-cloud-hail.la-on .la-cloud-hail__streak-l { animation: la-cloud-hail-streak-l 1.1s both; }
.la-cloud-hail:hover .la-cloud-hail__streak-m, .la-cloud-hail.la-on .la-cloud-hail__streak-m { animation: la-cloud-hail-streak-m 1.1s both; }
.la-cloud-hail:hover .la-cloud-hail__streak-r, .la-cloud-hail.la-on .la-cloud-hail__streak-r { animation: la-cloud-hail-streak-r 1.1s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-l, .la-cloud-hail.la-on .la-cloud-hail__stone-l { animation: la-cloud-hail-stone-l 1.1s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-m, .la-cloud-hail.la-on .la-cloud-hail__stone-m { animation: la-cloud-hail-stone-m 1.1s both; }
.la-cloud-hail:hover .la-cloud-hail__stone-r, .la-cloud-hail.la-on .la-cloud-hail__stone-r { animation: la-cloud-hail-stone-r 1.1s both; }
@keyframes la-cloud-hail-streak-l {
  0%, 1% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  14% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  14.1%, 51% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  51.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  65%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-streak-m {
  0%, 14% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  27% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  27.1%, 64% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  64.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  78%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-streak-r {
  0%, 27% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  40.1%, 77% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  77.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  91%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-stone-l {
  0%, 13% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  32% { transform: translateY(-7.5px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  50%, 100% { transform: none; }
}
@keyframes la-cloud-hail-stone-m {
  0%, 26% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  45% { transform: translateY(-7.5px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  63%, 100% { transform: none; }
}
@keyframes la-cloud-hail-stone-r {
  0%, 39% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  58% { transform: translateY(-7.5px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-hail .la-cloud-hail__streak-l, .la-cloud-hail .la-cloud-hail__streak-m, .la-cloud-hail .la-cloud-hail__streak-r, .la-cloud-hail .la-cloud-hail__stone-l, .la-cloud-hail .la-cloud-hail__stone-m, .la-cloud-hail .la-cloud-hail__stone-r { animation: none !important; } }
`

export function CloudHailIcon({ size = 24, animate, className, ...props }: CloudHailIconProps) {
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
      className={`la-cloud-hail${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path className="la-cloud-hail__streak-r" pathLength={1} d="M16 14v2" />
      <path className="la-cloud-hail__streak-l" pathLength={1} d="M8 14v2" />
      <path className="la-cloud-hail__stone-r" d="M16 20h.01" />
      <path className="la-cloud-hail__stone-l" d="M8 20h.01" />
      <path className="la-cloud-hail__streak-m" pathLength={1} d="M12 16v2" />
      <path className="la-cloud-hail__stone-m" d="M12 22h.01" />
    </svg>
  )
}

export default CloudHailIcon
