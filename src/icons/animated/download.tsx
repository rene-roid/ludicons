import { useId } from 'react'
import type { SVGProps } from 'react'

export interface DownloadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Down it comes: the arrow draws back and dives into the tray, which dips and fills with what it brought, while the
// next arrow is already coming down; then the tray empties.
const css = `
.la-download .la-download__fx-first { opacity: 0; }
.la-download .la-download__arrow { transform-box: view-box; transform-origin: 12px 2px; }
.la-download .la-download__fx-ink { opacity: 0; }
.la-download:hover .la-download__fx-first, .la-download.la-on .la-download__fx-first { animation: la-download-fx-first 0.9s both; }
.la-download:hover .la-download__arrow, .la-download.la-on .la-download__arrow { animation: la-download-arrow 0.9s both; }
.la-download:hover .la-download__tray, .la-download.la-on .la-download__tray { animation: la-download-tray 0.9s both; }
.la-download:hover .la-download__fx-ink, .la-download.la-on .la-download__fx-ink { animation: la-download-fx-ink 0.9s both; }
@keyframes la-download-fx-first {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.22% { opacity: 1; transform: translate(0px, -1.5px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  28.89% { opacity: 1; transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translate(0px, 19px); }
}
@keyframes la-download-arrow {
  0% { opacity: 0; transform: scale(0); animation-timing-function: steps(1, end); }
  26.67% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.25, .5, .2, 1); }
  66.67%, 100% { opacity: 1; transform: none; }
}
@keyframes la-download-tray {
  0% { transform: none; animation-timing-function: linear; }
  25% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.22% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.78%, 100% { transform: none; }
}
@keyframes la-download-fx-ink {
  0%, 24.44% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  40%, 62.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { opacity: 1; transform: translate(0px, 5px); }
}
@media (prefers-reduced-motion: reduce) { .la-download .la-download__fx-first, .la-download .la-download__arrow, .la-download .la-download__tray, .la-download .la-download__fx-ink { animation: none !important; } }
`

export function DownloadIcon({ size = 24, animate, className, ...props }: DownloadIconProps) {
  const id = `la-download-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
        <clipPath id={`${id}-floor`}>
          <path d="M0 0h24v20.5H0z" />
        </clipPath>
        <clipPath id={`${id}-inside`}>
          <path d="M3 15h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-floor)`}>
        <path className="la-download__fx-first" d="M12 3v12M7 10l5 5 5-5" />
      </g>
      <g className="la-download__arrow">
        <path d="M12 15V3" />
        <path d="m7 10 5 5 5-5" />
      </g>
      <g className="la-download__tray">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <g clipPath={`url(#${id}-inside)`}>
          <path className="la-download__fx-ink" fill="currentColor" stroke="none" d="M2 17.7h20v5H2z" />
        </g>
      </g>
    </svg>
  )
}

export default DownloadIcon
