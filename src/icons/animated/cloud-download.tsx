import { type SVGProps, useId } from 'react'

export interface CloudDownloadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloading: the cloud fills up solid from the top while one white arrow after another streams down through the
// ink; then the ink runs out of the bottom and the last arrow is let down into place (cloud-upload the other way
// round).
const css = `
.la-cloud-download .la-cloud-download__fx-ink { opacity: 0; }
.la-cloud-download:hover .la-cloud-download__stem, .la-cloud-download.la-on .la-cloud-download__stem { animation: la-cloud-download-stem 1.18s both; }
.la-cloud-download:hover .la-cloud-download__head, .la-cloud-download.la-on .la-cloud-download__head { animation: la-cloud-download-head 1.18s both; }
.la-cloud-download:hover .la-cloud-download__arrow, .la-cloud-download.la-on .la-cloud-download__arrow { animation: la-cloud-download-launch 1.18s both; }
.la-cloud-download:hover .la-cloud-download__fx-ink, .la-cloud-download.la-on .la-cloud-download__fx-ink { animation: la-cloud-download-fill 1.18s both, la-cloud-download-ink-show 1.18s both; }
.la-cloud-download:hover .la-cloud-download__stream, .la-cloud-download.la-on .la-cloud-download__stream { animation: la-cloud-download-stream 1.18s both; }
@keyframes la-cloud-download-stem {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  16.5% { opacity: 0; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  67.8% { opacity: 1; stroke-dasharray: .05 3; stroke-dashoffset: -.95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.29%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-cloud-download-head {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  16.5% { opacity: 0; transform: translate(0px, -7.6px); animation-timing-function: steps(1, end); }
  67.8% { opacity: 1; transform: translate(0px, -7.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.29%, 100% { opacity: 1; transform: none; }
}
@keyframes la-cloud-download-launch {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.17% { transform: translate(0px, -1.2px); animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  16.5% { transform: translate(0px, 1.9px); animation-timing-function: steps(1, end); }
  16.6%, 100% { transform: none; }
}
@keyframes la-cloud-download-fill {
  0% { transform: translate(0px, -16px); animation-timing-function: linear; }
  11.02% { transform: translate(0px, -16px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.42% { transform: none; animation-timing-function: linear; }
  57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  84.75%, 100% { transform: translate(0px, 16px); }
}
@keyframes la-cloud-download-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.59% { opacity: 1; animation-timing-function: steps(1, end); }
  85.17%, 100% { opacity: 0; }
}
@keyframes la-cloud-download-stream {
  0% { transform: none; animation-timing-function: linear; }
  12.71% { transform: none; animation-timing-function: linear; }
  82% { transform: translate(0px, 47px); animation-timing-function: linear; }
  92.37% { transform: translate(0px, 47px); animation-timing-function: steps(1, end); }
  92.46%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-download .la-cloud-download__stem, .la-cloud-download .la-cloud-download__head, .la-cloud-download .la-cloud-download__arrow, .la-cloud-download .la-cloud-download__fx-ink, .la-cloud-download .la-cloud-download__stream { animation: none !important; } }
`

export function CloudDownloadIcon({ size = 24, animate, className, ...props }: CloudDownloadIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-cloud-download${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-download-cloud-${uid}`}>
          <path d="M17.5 18H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`la-cloud-download-sky-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-40" width="48" height="100">
          <path fill="#fff" stroke="none" d="M-12 -40h48v100h-48z" />
          <g className="la-cloud-download__stream" stroke="#000">
            <path d="M12 21v-8M9 18l3 3 3-3" transform="translate(-1 -5)" />
            <path d="M12 21v-8M9 18l3 3 3-3" transform="translate(-1 -18)" />
            <path d="M12 21v-8M9 18l3 3 3-3" transform="translate(-1 -31)" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-cloud-download-sky-${uid})`}>
        <g clipPath={`url(#la-cloud-download-cloud-${uid})`}>
          <path className="la-cloud-download__fx-ink" fill="currentColor" stroke="none" d="M0 2h24v17H0z" />
        </g>
      </g>
      <path d="M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <g className="la-cloud-download__arrow">
        <path className="la-cloud-download__stem" pathLength={1} d="M12 21v-8" />
        <path className="la-cloud-download__head" d="m9 18 3 3 3-3" />
      </g>
    </svg>
  )
}

export default CloudDownloadIcon
