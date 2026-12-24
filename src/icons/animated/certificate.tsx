import { type SVGProps, useId } from 'react'

export interface CertificateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Made out and sealed: the two lines of text are written again, one after the other, and ink closes in on the seal
// from its rim until it is solid, holds, and opens up again.
const css = `
.la-certificate .la-certificate__fx-ink { opacity: 0; }
.la-certificate .la-certificate__hole { transform-box: view-box; transform-origin: 19px 13px; }
.la-certificate:hover .la-certificate__line-1, .la-certificate.la-on .la-certificate__line-1 { animation: la-certificate-line-1 1.05s both; }
.la-certificate:hover .la-certificate__line-2, .la-certificate.la-on .la-certificate__line-2 { animation: la-certificate-line-2 1.05s both; }
.la-certificate:hover .la-certificate__fx-ink, .la-certificate.la-on .la-certificate__fx-ink { animation: la-certificate-fx-ink 1.05s both; }
.la-certificate:hover .la-certificate__hole, .la-certificate.la-on .la-certificate__hole { animation: la-certificate-hole 1.05s both; }
@keyframes la-certificate-line-1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.19%, 19.05% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.94; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.1%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-certificate-line-2 {
  0%, 5.71% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.05%, 35.24% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.92; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.43%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-certificate-fx-ink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  43.81% { opacity: 1; animation-timing-function: steps(1, end); }
  96.19%, 100% { opacity: 0; }
}
@keyframes la-certificate-hole {
  0%, 43.81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.95%, 73.33% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-certificate .la-certificate__line-1, .la-certificate .la-certificate__line-2, .la-certificate .la-certificate__fx-ink, .la-certificate .la-certificate__hole { animation: none !important; } }
`

export function CertificateIcon({ size = 24, animate, className, ...props }: CertificateIconProps) {
  const id = `la-certificate-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-certificate${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-certificate__hole" cx="19" cy="13" r="2.1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-certificate__line-1" pathLength={1} d="M12 10H6" />
      <path d="m20.69 15.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
      <path d="M22 6.675V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" />
      <path className="la-certificate__line-2" pathLength={1} d="M6 14h4" />
      <circle cx="19" cy="13" r="3" />
      <g mask={`url(#${id}-hollow)`}>
        <circle className="la-certificate__fx-ink" cx="19" cy="13" r="3" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default CertificateIcon
