import { useId, type SVGProps } from 'react'

export interface FileScanIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copied: the beam of the scanner comes down over the whole page, and as it passes the brackets a solid little copy
// of the page is burnt in between them; they close on it, got it, and the copy is wiped away again. A mask riding
// with the beam keeps the page clear of it, and the copy is only drawn above the beam.
const css = `
.la-file-scan__fx-beam, .la-file-scan__fx-gap, .la-file-scan__fx-page { opacity: 0; }
.la-file-scan:hover .la-file-scan__tl, .la-file-scan.la-on .la-file-scan__tl { animation: la-file-scan-tl 1.2s both; }
.la-file-scan:hover .la-file-scan__bl, .la-file-scan.la-on .la-file-scan__bl { animation: la-file-scan-bl 1.2s both; }
.la-file-scan:hover .la-file-scan__tr, .la-file-scan.la-on .la-file-scan__tr { animation: la-file-scan-tr 1.2s both; }
.la-file-scan:hover .la-file-scan__br, .la-file-scan.la-on .la-file-scan__br { animation: la-file-scan-br 1.2s both; }
.la-file-scan:hover .la-file-scan__fx-beam, .la-file-scan.la-on .la-file-scan__fx-beam { animation: la-file-scan-beam 1.2s both, la-file-scan-show 1.2s both; }
.la-file-scan:hover .la-file-scan__fx-gap, .la-file-scan.la-on .la-file-scan__fx-gap { animation: la-file-scan-beam 1.2s both, la-file-scan-show 1.2s both; }
.la-file-scan:hover .la-file-scan__fx-page-level, .la-file-scan.la-on .la-file-scan__fx-page-level { animation: la-file-scan-copied 1.2s both; }
.la-file-scan:hover .la-file-scan__fx-page, .la-file-scan.la-on .la-file-scan__fx-page { animation: la-file-scan-page 1.2s both; }
.la-file-scan .la-file-scan__fx-beam, .la-file-scan .la-file-scan__fx-gap { transform-box: view-box; transform-origin: 12px 12px; }
@keyframes la-file-scan-beam {
  0% { transform: translateY(-9.5px) scaleX(.02); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9% { transform: translateY(-9.5px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  46% { transform: translateY(9.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56%, 100% { transform: translateY(9.5px) scaleX(.02); }
}
@keyframes la-file-scan-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  .5% { opacity: 1; animation-timing-function: steps(1, end); }
  56%, 100% { opacity: 0; }
}
@keyframes la-file-scan-page {
  0%, 3.9% { opacity: 0; }
  4%, 95% { opacity: 1; }
  95.1%, 100% { opacity: 0; }
}
@keyframes la-file-scan-tl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 44% { transform: translate(-0.8px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(0.6px, 0.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-file-scan-bl {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 44% { transform: translate(-0.8px, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(0.6px, -0.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-file-scan-tr {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 44% { transform: translate(0.8px, -0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(-0.6px, 0.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-file-scan-br {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12%, 44% { transform: translate(0.8px, 0.8px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  50% { transform: translate(-0.6px, -0.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  64%, 100% { transform: none; }
}
@keyframes la-file-scan-copied {
  0%, 9% { transform: translateY(-9.5px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  46%, 74% { transform: translateY(9.5px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  95%, 100% { transform: translateY(1px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-scan .la-file-scan__tl, .la-file-scan .la-file-scan__bl, .la-file-scan .la-file-scan__tr, .la-file-scan .la-file-scan__br, .la-file-scan .la-file-scan__fx-beam, .la-file-scan .la-file-scan__fx-gap, .la-file-scan .la-file-scan__fx-page-level, .la-file-scan .la-file-scan__fx-page { animation: none !important; } }
`

export function FileScanIcon({ size = 24, animate, className, ...props }: FileScanIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-scan${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-scan-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-scan__fx-gap" d="M0 12h24" stroke="#000" strokeWidth={4.8} />
        </mask>
        <mask id={`la-file-scan-above-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-file-scan__fx-page-level" y="-13" width="24" height="25" fill="#fff" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-file-scan-clear-${id})`}>
        <path d="M20 10V8a2.4 2.4 0 0 0-.706-1.704l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4.35" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-scan__tl" d="M16 14a2 2 0 0 0-2 2" />
        <path className="la-file-scan__bl" d="M16 22a2 2 0 0 1-2-2" />
        <path className="la-file-scan__tr" d="M20 14a2 2 0 0 1 2 2" />
        <path className="la-file-scan__br" d="M20 22a2 2 0 0 0 2-2" />
        <g className="la-file-scan__fx-page" mask={`url(#la-file-scan-above-${id})`}>
          <path className="la-file-scan__fx-page-copy" d="M16 15.4h2.4l1.6 1.6v3.6h-4z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-file-scan__fx-beam" d="M2 12h20" />
    </svg>
  )
}

export default FileScanIcon
