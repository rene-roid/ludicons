import { useId, type SVGProps } from 'react'

export interface ImportIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Imported: the arrow winds up and dives in through the open top, the box fills up with what it brought until it is solid and closed,
// and a tick is cut into it, done; then it empties and the next arrow comes down.
const css = `
.la-import .la-import__fx-full, .la-import .la-import__fx-next-shaft, .la-import .la-import__fx-next-head { opacity: 0; }
.la-import .la-import__fx-tick { opacity: 0; }
.la-import:hover .la-import__arrow, .la-import.la-on .la-import__arrow { animation: la-import-arrow 1.2s both; }
.la-import:hover .la-import__box, .la-import.la-on .la-import__box { animation: la-import-box 1.2s both; }
.la-import:hover .la-import__fx-full, .la-import.la-on .la-import__fx-full { animation: la-import-fx-full 1.2s both; }
.la-import:hover .la-import__level, .la-import.la-on .la-import__level { animation: la-import-level 1.2s both; }
.la-import:hover .la-import__fx-tick, .la-import.la-on .la-import__fx-tick { animation: la-import-fx-tick 1.2s both; }
.la-import:hover .la-import__fx-next-shaft, .la-import.la-on .la-import__fx-next-shaft { animation: la-import-fx-next-shaft 1.2s both; }
.la-import:hover .la-import__fx-next-head, .la-import.la-on .la-import__fx-next-head { animation: la-import-fx-next-head 1.2s both; }
@keyframes la-import-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  24.25% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  95.83% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-import-box {
  0% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: none; }
  100% { transform: none; }
}
@keyframes la-import-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-import-level {
  0% { transform: translateY(19px); animation-timing-function: linear; }
  18.33% { transform: translateY(17px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: none; animation-timing-function: linear; }
  71.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { transform: translateY(19px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-import-fx-tick {
  0% { opacity: 0; stroke-dasharray: .2 2; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: .2 2; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; stroke-dasharray: 1.05 2; }
  100% { opacity: 0; stroke-dasharray: 1.05 2; }
}
@keyframes la-import-fx-next-shaft {
  0% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .9; animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .75; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.83% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-import-fx-next-head {
  0% { opacity: 0; transform: translateY(-9px); animation-timing-function: steps(1, end); }
  79.17% { opacity: 1; transform: translateY(-9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.83% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-import .la-import__arrow, .la-import .la-import__box, .la-import .la-import__fx-full, .la-import .la-import__level, .la-import .la-import__fx-tick, .la-import .la-import__fx-next-shaft, .la-import .la-import__fx-next-head { animation: none !important; } }
`

export function ImportIcon({ size = 24, animate, className, ...props }: ImportIconProps) {
  const uid = `la-import-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-import${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${uid}-floor`}><path d="M0 0h24v20H0z" /></clipPath>
        <clipPath id={`${uid}-fill`}><rect className="la-import__level" x="0" y="3" width="24" height="20" /></clipPath>
        <mask id={`${uid}-done`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-import__fx-tick" pathLength={1} stroke="#000" strokeWidth={2.4} d="m7.5 12.5 3 3 6-6" />
        </mask>
      </defs>
      <g clipPath={`url(#${uid}-floor)`}>
        <g className="la-import__arrow">
          <path d="M12 3v12" />
          <path d="m8 11 4 4 4-4" />
        </g>
      </g>
      <path className="la-import__fx-next-shaft" pathLength={1} d="M12 3v12" />
      <path className="la-import__fx-next-head" d="m8 11 4 4 4-4" />
      <g className="la-import__box">
        <g clipPath={`url(#${uid}-fill)`}>
          <g mask={`url(#${uid}-done)`}>
            <path className="la-import__fx-full" fill="currentColor" d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
          </g>
        </g>
        <path d="M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
      </g>
    </svg>
  )
}

export default ImportIcon
