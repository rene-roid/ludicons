import { useId, type SVGProps } from 'react'

export interface CherryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// From blossom to fruit: the cherries shrink back into their buds, two five-petalled blossoms open on the stems,
// then the petals fold away as ripe solid cherries swell up in their place and fade to the outline.
const css = `
.la-cherry .la-cherry__fruit-1, .la-cherry .la-cherry__fx-ripe-1, .la-cherry .la-cherry__fx-bloom-1 { transform-box: view-box; transform-origin: 7px 16.5px; }
.la-cherry .la-cherry__fx-ripe-1, .la-cherry .la-cherry__fx-bloom-1 { opacity: 0; }
.la-cherry .la-cherry__fruit-2, .la-cherry .la-cherry__fx-ripe-2, .la-cherry .la-cherry__fx-bloom-2 { transform-box: view-box; transform-origin: 17px 16.5px; }
.la-cherry .la-cherry__fx-ripe-2, .la-cherry .la-cherry__fx-bloom-2 { opacity: 0; }
.la-cherry .la-cherry__fx-ink { opacity: 0; }
.la-cherry:hover .la-cherry__fruit-1, .la-cherry.la-on .la-cherry__fruit-1 { animation: la-cherry-fruit-1 1.2s both; }
.la-cherry:hover .la-cherry__fx-bloom-1, .la-cherry.la-on .la-cherry__fx-bloom-1 { animation: la-cherry-bloom-1 1.2s both; }
.la-cherry:hover .la-cherry__fx-ripe-1, .la-cherry.la-on .la-cherry__fx-ripe-1 { animation: la-cherry-ripe-1 1.2s both; }
.la-cherry:hover .la-cherry__fruit-2, .la-cherry.la-on .la-cherry__fruit-2 { animation: la-cherry-fruit-2 1.2s both; }
.la-cherry:hover .la-cherry__fx-bloom-2, .la-cherry.la-on .la-cherry__fx-bloom-2 { animation: la-cherry-bloom-2 1.2s both; }
.la-cherry:hover .la-cherry__fx-ripe-2, .la-cherry.la-on .la-cherry__fx-ripe-2 { animation: la-cherry-ripe-2 1.2s both; }
.la-cherry:hover .la-cherry__fx-ink, .la-cherry.la-on .la-cherry__fx-ink { animation: la-cherry-ink 1.2s both; }
@keyframes la-cherry-fruit-1 {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  12.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  68% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-cherry-bloom-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  10% { opacity: 1; transform: rotate(-60deg) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27% { opacity: 1; transform: none; animation-timing-function: linear; }
  40% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { opacity: 1; transform: rotate(40deg) scale(.5); animation-timing-function: steps(1, end); }
  52.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cherry-ripe-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66% { opacity: 1; transform: none; animation-timing-function: linear; }
  76% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  92% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cherry-fruit-2 {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19% { opacity: 1; transform: scale(.4); animation-timing-function: steps(1, end); }
  19.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  75% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-cherry-bloom-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  17% { opacity: 1; transform: rotate(-60deg) scale(.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34% { opacity: 1; transform: none; animation-timing-function: linear; }
  47% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  59% { opacity: 1; transform: rotate(40deg) scale(.5); animation-timing-function: steps(1, end); }
  59.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cherry-ripe-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  52% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73% { opacity: 1; transform: none; animation-timing-function: linear; }
  83% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  99% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-cherry-ink {
  0%, 99.9% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cherry .la-cherry__fruit-1, .la-cherry .la-cherry__fx-bloom-1, .la-cherry .la-cherry__fx-ripe-1, .la-cherry .la-cherry__fruit-2, .la-cherry .la-cherry__fx-bloom-2, .la-cherry .la-cherry__fx-ripe-2, .la-cherry .la-cherry__fx-ink { animation: none !important; } }
`

export function CherryIcon({ size = 24, animate, className, ...props }: CherryIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const maskId = `la-cherry-mask-${uid}`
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
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M4.6 17.4a2.5 2.5 0 0 0 1.6 2.1M14.6 17.4a2.5 2.5 0 0 0 1.6 2.1" stroke="#000" strokeWidth={1.6} />
        </mask>
      </defs>
      <path className="la-cherry__fruit-1" d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
      <path className="la-cherry__fruit-2" d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" />
      <path d="M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12" />
      <path d="M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7" />
      {/* blossoms, then the ripe fruit with a shine cut out of it */}
      <path className="la-cherry__fx-bloom-1" d="M6.778 15.097a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M7.723 18.003a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M5.25 19.8a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M2.777 18.003a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M3.722 15.097a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0" fill="currentColor" stroke="none" />
      <path className="la-cherry__fx-bloom-2" d="M16.778 15.097a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M17.723 18.003a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M15.25 19.8a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M12.777 18.003a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0M13.722 15.097a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0-3.5 0" fill="currentColor" stroke="none" />
      <g className="la-cherry__fx-ripe-1">
        <path className="la-cherry__fx-ink" d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" fill="currentColor" mask={`url(#${maskId})`} />
      </g>
      <g className="la-cherry__fx-ripe-2">
        <path className="la-cherry__fx-ink" d="M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3" fill="currentColor" mask={`url(#${maskId})`} />
      </g>
    </svg>
  )
}

export default CherryIcon
