import { useId, type SVGProps } from 'react'

export interface QrCodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the beam runs down the code and decodes it line by line, and the message inside turns out to be a big pixel
// heart; the beam runs back up and turns it into a code again.
const css = `
.la-qr-code-playful .la-qr-code-playful__fx-beam, .la-qr-code-playful .la-qr-code-playful__fx-heart { opacity: 0; }
.la-qr-code-playful .la-qr-code-playful__fx-beam { transform-box: view-box; transform-origin: 12px 0px; }
.la-qr-code-playful:hover .la-qr-code-playful__below, .la-qr-code-playful.la-on .la-qr-code-playful__below { animation: la-qr-code-playful-below 1.3s both; }
.la-qr-code-playful:hover .la-qr-code-playful__above, .la-qr-code-playful.la-on .la-qr-code-playful__above { animation: la-qr-code-playful-below 1.3s both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-beam, .la-qr-code-playful.la-on .la-qr-code-playful__fx-beam { animation: la-qr-code-playful-beam 1.3s both, la-qr-code-playful-beam-on 1.3s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__code, .la-qr-code-playful.la-on .la-qr-code-playful__code { animation: la-qr-code-playful-code 1.3s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-heart, .la-qr-code-playful.la-on .la-qr-code-playful__fx-heart { animation: la-qr-code-playful-heart 1.3s steps(1, end) both; }
@keyframes la-qr-code-playful-below {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  31.67%, 62% { transform: translateY(24.4px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  90%, 100% { transform: none; }
}
@keyframes la-qr-code-playful-beam {
  0% { transform: translateY(1px) scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  31.67% { transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: translateY(23px) scaleX(0); animation-timing-function: linear; }
  52% { transform: translateY(23px) scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99%, 100% { transform: translateY(1px) scaleX(0); }
}
@keyframes la-qr-code-playful-beam-on {
  0% { opacity: 0; }
  .5% { opacity: 1; }
  99%, 100% { opacity: 0; }
}
@keyframes la-qr-code-playful-code {
  0% { opacity: 1; }
  31.67% { opacity: 0; }
  62%, 100% { opacity: 1; }
}
@keyframes la-qr-code-playful-heart {
  0% { opacity: 0; }
  4% { opacity: 1; }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-qr-code-playful .la-qr-code-playful__below, .la-qr-code-playful .la-qr-code-playful__above, .la-qr-code-playful .la-qr-code-playful__fx-beam, .la-qr-code-playful .la-qr-code-playful__code, .la-qr-code-playful .la-qr-code-playful__fx-heart { animation: none !important; } }
`

export function QrCodePlayfulIcon({ size = 24, animate, className, ...props }: QrCodePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const unreadId = `la-qr-code-playful-unread-${uid}`
  const readId = `la-qr-code-playful-read-${uid}`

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
      className={`la-qr-code-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={unreadId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-qr-code-playful__below" y="2.2" width="24" height="30" fill="white" stroke="none" />
        </mask>
        <mask id={readId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-qr-code-playful__above" y="-26.6" width="24" height="24" fill="white" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${unreadId})`}>
        <g className="la-qr-code-playful__code">
          <rect width="5" height="5" x="3" y="3" rx="1" />
          <rect width="5" height="5" x="16" y="3" rx="1" />
          <rect width="5" height="5" x="3" y="16" rx="1" />
          <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
          <path d="M21 21v.01" />
          <path d="M12 7v3a2 2 0 0 1-2 2H7" />
          <path d="M3 12h.01" />
          <path d="M12 3h.01" />
          <path d="M12 16v.01" />
          <path d="M16 12h1" />
          <path d="M21 12v.01" />
          <path d="M12 21v-1" />
        </g>
      </g>
      <g mask={`url(#${readId})`}>
        <g className="la-qr-code-playful__fx-heart" fill="currentColor" stroke="none">
          <path className="la-qr-code-playful__fx-heart-pixels" d="M5.5 4.2h5.2v2.65h-5.2zM13.3 4.2h5.2v2.65h-5.2zM2.9 6.8h18.2v2.65h-18.2zM2.9 9.4h18.2v2.65h-18.2zM5.5 12h13v2.65h-13zM8.1 14.6h7.8v2.65h-7.8zM10.7 17.2h2.6v2.6h-2.6z" />
        </g>
      </g>
      <path className="la-qr-code-playful__fx-beam" d="M1.5 0h21" />
    </svg>
  )
}

export default QrCodePlayfulIcon
