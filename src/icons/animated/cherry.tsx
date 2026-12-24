import { type SVGProps, useId } from 'react'

export interface CherryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Ripens: the two cherries fill up with solid colour one just after the other, a shine on each, hang there ripe for a
// beat, and the colour sinks away again.
const css = `
.la-cherry .la-cherry__fx-ripe { opacity: 0; }
.la-cherry:hover .la-cherry__fx-ripe, .la-cherry.la-on .la-cherry__fx-ripe { animation: la-cherry-ripe 1.04s both; }
.la-cherry:hover .la-cherry__level-1, .la-cherry.la-on .la-cherry__level-1 { animation: la-cherry-level-1 1.04s both; }
.la-cherry:hover .la-cherry__level-2, .la-cherry.la-on .la-cherry__level-2 { animation: la-cherry-level-2 1.04s both; }
@keyframes la-cherry-ripe {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  98.27%, 100% { opacity: 0; }
}
@keyframes la-cherry-level-1 {
  0% { transform: translate(0px, 13px); animation-timing-function: linear; }
  1.92% { transform: translate(0px, 11.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  32.69%, 55.77% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.46% { transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  98.27%, 100% { transform: none; }
}
@keyframes la-cherry-level-2 {
  0% { transform: translate(0px, 13px); animation-timing-function: linear; }
  10.58% { transform: translate(0px, 11.5px); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  41.35%, 64.42% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.12% { transform: translate(0px, 12.5px); animation-timing-function: steps(1, end); }
  98.27%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cherry .la-cherry__fx-ripe, .la-cherry .la-cherry__level-1, .la-cherry .la-cherry__level-2 { animation: none !important; } }
`

export function CherryIcon({ size = 24, animate, className, ...props }: CherryIconProps) {
  const id = `la-cherry-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-cherry${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-one`}>
          <path className="la-cherry__level-1" d="M0 11h12v12H0z" />
        </clipPath>
        <clipPath id={`${id}-two`}>
          <path className="la-cherry__level-2" d="M12 11h12v12H12z" />
        </clipPath>
        <mask id={`${id}-shine`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth="1.6" d="M4.6 17.4a2.5 2.5 0 0 0 1.6 2.1M14.6 17.4a2.5 2.5 0 0 0 1.6 2.1" />
        </mask>
      </defs>
      <path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
      <path d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
      <path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12" />
      <path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7" />
      <g className="la-cherry__fx-ripe" fill="currentColor" stroke="none" mask={`url(#${id}-shine)`}>
        <g clipPath={`url(#${id}-one)`}>
          <path className="la-cherry__fx-ripe-1" d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
        </g>
        <g clipPath={`url(#${id}-two)`}>
          <path className="la-cherry__fx-ripe-2" d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
        </g>
      </g>
    </svg>
  )
}

export default CherryIcon
