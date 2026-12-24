import { useId } from 'react'
import type { SVGProps } from 'react'

export interface UploadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Off it goes: the arrow ducks into the tray as it fills up, shoots off into the distance with the load, and the
// next arrow rises out of the tray behind it.
const css = `
.la-upload .la-upload__fx-first { opacity: 0; transform-box: view-box; transform-origin: 12px 2px; }
.la-upload .la-upload__fx-ink { opacity: 0; }
.la-upload:hover .la-upload__fx-first, .la-upload.la-on .la-upload__fx-first { animation: la-upload-fx-first 0.88s both; }
.la-upload:hover .la-upload__arrow, .la-upload.la-on .la-upload__arrow { animation: la-upload-arrow 0.88s both; }
.la-upload:hover .la-upload__tray, .la-upload.la-on .la-upload__tray { animation: la-upload-tray 0.88s both; }
.la-upload:hover .la-upload__fx-ink, .la-upload.la-on .la-upload__fx-ink { animation: la-upload-fx-ink 0.88s both; }
@keyframes la-upload-fx-first {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.32%, 22.73% { opacity: 1; transform: translate(0px, 2px); animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  42.05% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: scale(0); }
}
@keyframes la-upload-arrow {
  0% { opacity: 0; transform: translate(0px, 19px); animation-timing-function: steps(1, end); }
  35.23% { opacity: 1; transform: translate(0px, 19px); animation-timing-function: cubic-bezier(.3, .2, .3, 1); }
  84.09%, 100% { opacity: 1; transform: none; }
}
@keyframes la-upload-tray {
  0%, 6.82% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.32%, 22.73% { transform: translate(0px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.64%, 100% { transform: none; }
}
@keyframes la-upload-fx-ink {
  0% { opacity: 1; transform: translate(0px, 5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.32%, 28.41% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.18%, 100% { opacity: 1; transform: translate(0px, 5px); }
}
@media (prefers-reduced-motion: reduce) { .la-upload .la-upload__fx-first, .la-upload .la-upload__arrow, .la-upload .la-upload__tray, .la-upload .la-upload__fx-ink { animation: none !important; } }
`

export function UploadIcon({ size = 24, animate, className, ...props }: UploadIconProps) {
  const id = `la-upload-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-upload${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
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
      <path className="la-upload__fx-first" d="M12 3v12M17 8l-5-5-5 5" />
      <g clipPath={`url(#${id}-floor)`}>
        <g className="la-upload__arrow">
          <path d="M12 3v12" />
          <path d="m17 8-5-5-5 5" />
        </g>
      </g>
      <g className="la-upload__tray">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <g clipPath={`url(#${id}-inside)`}>
          <path className="la-upload__fx-ink" fill="currentColor" stroke="none" d="M2 17.7h20v5H2z" />
        </g>
      </g>
    </svg>
  )
}

export default UploadIcon
