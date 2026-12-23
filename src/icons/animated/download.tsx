import { useId, type SVGProps } from 'react'

export interface DownloadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloaded: the arrow winds up and dives into the tray, the tray fills up with what it brought until it is solid,
// and a tick is drawn over it, done; then the tray empties and the next arrow comes down.
const css = `
.la-download .la-download__fx-full, .la-download .la-download__fx-tick { opacity: 0; }
.la-download .la-download__fx-next-shaft, .la-download .la-download__fx-next-head { opacity: 0; }
.la-download:hover .la-download__arrow, .la-download.la-on .la-download__arrow { animation: la-download-arrow 1.2s both; }
.la-download:hover .la-download__tray, .la-download.la-on .la-download__tray { animation: la-download-tray 1.2s both; }
.la-download:hover .la-download__fx-full, .la-download.la-on .la-download__fx-full { animation: la-download-fx-full 1.2s both; }
.la-download:hover .la-download__level, .la-download.la-on .la-download__level { animation: la-download-level 1.2s both; }
.la-download:hover .la-download__fx-tick, .la-download.la-on .la-download__fx-tick { animation: la-download-fx-tick 1.2s both; }
.la-download:hover .la-download__fx-next-shaft, .la-download.la-on .la-download__fx-next-shaft { animation: la-download-fx-next-shaft 1.2s both; }
.la-download:hover .la-download__fx-next-head, .la-download.la-on .la-download__fx-next-head { animation: la-download-fx-next-head 1.2s both; }
@keyframes la-download-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.17% { opacity: 1; transform: translateY(-1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  24.17% { opacity: 1; transform: translateY(18px); animation-timing-function: steps(1, end); }
  24.25% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  95.83% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-download-tray {
  0% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35% { transform: none; }
  100% { transform: none; }
}
@keyframes la-download-fx-full {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18.33% { opacity: 1; animation-timing-function: steps(1, end); }
  84.17% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-download-level {
  0% { transform: translateY(9px); animation-timing-function: linear; }
  18.33% { transform: translateY(9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.67% { transform: none; animation-timing-function: linear; }
  73.33% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.17% { transform: translateY(9px); animation-timing-function: steps(1, end); }
  85% { transform: none; }
  100% { transform: none; }
}
@keyframes la-download-fx-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: linear; }
  69.17% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.5% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  77.58% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.95; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.95; }
}
@keyframes la-download-fx-next-shaft {
  0% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.708; animation-timing-function: steps(1, end); }
  78.33% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: -.708; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.83% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-download-fx-next-head {
  0% { opacity: 0; transform: translateY(-8.5px); animation-timing-function: steps(1, end); }
  78.33% { opacity: 1; transform: translateY(-8.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  95.83% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-download .la-download__arrow, .la-download .la-download__tray, .la-download .la-download__fx-full, .la-download .la-download__level, .la-download .la-download__fx-tick, .la-download .la-download__fx-next-shaft, .la-download .la-download__fx-next-head { animation: none !important; } }
`

export function DownloadIcon({ size = 24, animate, className, ...props }: DownloadIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-download${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-download-floor-${uid}`}><path d="M0 0h24v20.5H0z" /></clipPath>
        <clipPath id={`la-download-fill-${uid}`}><rect className="la-download__level" x="0" y="14" width="24" height="10" /></clipPath>
      </defs>
      <g clipPath={`url(#la-download-floor-${uid})`}>
        <g className="la-download__arrow">
          <path d="M12 15V3" />
          <path d="m7 10 5 5 5-5" />
        </g>
      </g>
      <path className="la-download__fx-next-shaft" pathLength={1} d="M12 15V3" />
      <path className="la-download__fx-next-head" d="m7 10 5 5 5-5" />
      <g className="la-download__tray">
        <g clipPath={`url(#la-download-fill-${uid})`}>
          <path className="la-download__fx-full" fill="currentColor" d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4z" />
        </g>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      </g>
      <path className="la-download__fx-tick" pathLength={1} d="m7 7.2 3.6 3.6L17.2 3.6" />
    </svg>
  )
}

export default DownloadIcon
