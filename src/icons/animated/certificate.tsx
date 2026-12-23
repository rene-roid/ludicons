import { type SVGProps, useId } from 'react'

export interface CertificateIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Signed and sealed: the text moves up to make room and a signature is scrawled underneath; then the seal is lifted,
// its ribbon rolled up behind it, and stamped down hard: it turns solid, light shoots off it and the ribbon tails
// drop open. Then the ink dries away and the text moves back.
const css = `
.la-certificate { overflow: visible; }
.la-certificate .la-certificate__text { transform: none; }
.la-certificate .la-certificate__fx-sign { opacity: 0; }
.la-certificate .la-certificate__seal { transform-box: view-box; transform-origin: 19px 13px; }
.la-certificate .la-certificate__fx-solid { opacity: 0; }
.la-certificate .la-certificate__hole { transform-box: view-box; transform-origin: 19px 13px; transform: scale(0); }
.la-certificate .la-certificate__fx-ray { opacity: 0; }
.la-certificate:hover .la-certificate__text, .la-certificate.la-on .la-certificate__text { animation: la-certificate-room 1.3s both; }
.la-certificate:hover .la-certificate__fx-sign, .la-certificate.la-on .la-certificate__fx-sign { animation: la-certificate-sign 1.3s both; }
.la-certificate:hover .la-certificate__seal, .la-certificate.la-on .la-certificate__seal { animation: la-certificate-stamp 1.3s both; }
.la-certificate:hover .la-certificate__ribbon, .la-certificate.la-on .la-certificate__ribbon { animation: la-certificate-ribbon 1.3s both; }
.la-certificate:hover .la-certificate__fx-solid, .la-certificate.la-on .la-certificate__fx-solid { animation: la-certificate-solid 1.3s steps(1, end) both; }
.la-certificate:hover .la-certificate__hole, .la-certificate.la-on .la-certificate__hole { animation: la-certificate-hole 1.3s both; }
.la-certificate:hover .la-certificate__fx-ray, .la-certificate.la-on .la-certificate__fx-ray { animation: la-certificate-ray 1.3s both; }
.la-certificate:hover .la-certificate__doc, .la-certificate.la-on .la-certificate__doc { animation: la-certificate-jolt 1.3s both; }
@keyframes la-certificate-room {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  10.77%, 81.54% { transform: translateY(-2.7px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.85%, 100% { transform: none; }
}
@keyframes la-certificate-sign {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.4, .1, .5, 1); }
  33.85%, 73.85% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .8); }
  84.62% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; animation-timing-function: steps(1, end); }
  84.69%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.97; }
}
@keyframes la-certificate-stamp {
  0%, 29.23% { transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  40.77% { transform: translate(-1px, -3px) scale(1.25); stroke-width: 1.6px; animation-timing-function: steps(1, end); }
  43.08% { transform: translate(-1px, -3px) scale(1.25); stroke-width: 1.6px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.23%, 100% { transform: none; stroke-width: 2px; }
}
@keyframes la-certificate-ribbon {
  0% { stroke-dasharray: .53 0 .53 1; animation-timing-function: steps(1, end); }
  20.77% { stroke-dasharray: .5 .001 .5 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  30.77%, 53.08% { stroke-dasharray: .06 .88 .06 1; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  64.62% { stroke-dasharray: .5 .001 .5 1; animation-timing-function: steps(1, end); }
  64.69%, 100% { stroke-dasharray: none; }
}
@keyframes la-certificate-solid {
  0% { opacity: 0; }
  49.23% { opacity: 1; }
  90.77% { opacity: 0; }
}
@keyframes la-certificate-hole {
  0%, 76.92% { transform: scale(0); animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  90.77%, 100% { transform: scale(1); }
}
@keyframes la-certificate-ray {
  0% { opacity: 0; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: steps(1, end); }
  50% { opacity: 1; stroke-dasharray: .6 2; stroke-dashoffset: .5; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.69% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  70% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.69% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; animation-timing-function: steps(1, end); }
  77.77%, 100% { opacity: 0; stroke-dasharray: 1.05 2; stroke-dashoffset: -.9; }
}
@keyframes la-certificate-jolt {
  0%, 49.23% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.92% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.54%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-certificate .la-certificate__text, .la-certificate .la-certificate__fx-sign, .la-certificate .la-certificate__seal, .la-certificate .la-certificate__ribbon, .la-certificate .la-certificate__fx-solid, .la-certificate .la-certificate__hole, .la-certificate .la-certificate__fx-ray, .la-certificate .la-certificate__doc { animation: none !important; } }
`

export function CertificateIcon({ size = 24, animate, className, ...props }: CertificateIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const inkId = `la-certificate-ink-${uid}`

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
        <mask id={inkId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-certificate__hole" cx="19" cy="13" r="4.2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-certificate__doc">
        <path d="M22 6.675V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" />
        <g className="la-certificate__text">
          <path d="M12 10H6" />
          <path d="M6 14h4" />
        </g>
        <path className="la-certificate__fx-sign" strokeWidth={1.6} pathLength={1} d="M5.8 17.2c1.6-1.6 3-3.4 2.4-4-.7-.6-1.7 3.9-.3 3.9 1.3 0 1.6-2 2.5-1.8.7.2.1 1.7 1 1.7.6 0 .9-.5 1.6-.5" />
      </g>
      <g className="la-certificate__seal">
        <path className="la-certificate__ribbon" pathLength={1} d="m20.69 15.479 1.29 4.88a.5.5 0 0 1-.698.591l-1.843-.849a1 1 0 0 0-.879.001l-1.846.85a.5.5 0 0 1-.692-.593l1.29-4.88" />
        <circle cx="19" cy="13" r="3" />
        <g mask={`url(#${inkId})`}>
          <circle className="la-certificate__fx-solid" cx="19" cy="13" r="3" fill="currentColor" />
        </g>
      </g>
      <path className="la-certificate__fx-ray" pathLength={1} d="M15.3 9.3 14 8" />
      <path className="la-certificate__fx-ray" pathLength={1} d="M19 7.8V6.4" />
      <path className="la-certificate__fx-ray" pathLength={1} d="m24.2 11.2 1.8-.7" />
      <path className="la-certificate__fx-ray" pathLength={1} d="m24.4 14.4 1.8.5" />
    </svg>
  )
}

export default CertificateIcon
