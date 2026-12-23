import type { SVGProps } from 'react'

export interface CloudHailIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hail comes down hard: a salvo of three stones shoots out of the cloud, left to right, hits the ground and bounces back up big as
// marbles before it drops again; the next streaks grow out of the cloud behind them.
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
  0%, 2% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  17.1%, 57% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  57.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  73%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-stone-l {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  36% { transform: translateY(-5.4px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  56%, 100% { transform: none; }
}
@keyframes la-cloud-hail-streak-m {
  0%, 9% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  24.1%, 64% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  64.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  80%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-stone-m {
  0%, 23% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  43% { transform: translateY(-5.4px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  63%, 100% { transform: none; }
}
@keyframes la-cloud-hail-streak-r {
  0%, 16% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  31% { opacity: 1; transform: translateY(4px); stroke-dasharray: 1.05 2.1; animation-timing-function: steps(1, end); }
  31.1%, 71% { opacity: 0; transform: none; stroke-dasharray: .01 2.1; animation-timing-function: steps(1, end); }
  71.1% { opacity: 1; transform: translateY(-1px); stroke-dasharray: .01 2.1; animation-timing-function: ease-out; }
  87%, 100% { opacity: 1; transform: none; stroke-dasharray: 1.05 2.1; }
}
@keyframes la-cloud-hail-stone-r {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.1, .6, .4, 1); }
  50% { transform: translateY(-5.4px) scale(1.9); animation-timing-function: cubic-bezier(.6, 0, .9, .4); }
  70%, 100% { transform: none; }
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
