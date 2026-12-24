import { useId, type SVGProps } from 'react'

export interface QrCodePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned: the beam runs down the code and decodes it line by line, and the message inside turns out to be a big pixel smile
// that winks at you; the beam runs back up and turns it into a code again.
const css = `
.la-qr-code-playful .la-qr-code-playful__fx-beam, .la-qr-code-playful .la-qr-code-playful__fx-smile { opacity: 0; }
.la-qr-code-playful:hover .la-qr-code-playful__below, .la-qr-code-playful.la-on .la-qr-code-playful__below { animation: la-qr-code-playful-below 1.2s both; }
.la-qr-code-playful:hover .la-qr-code-playful__above, .la-qr-code-playful.la-on .la-qr-code-playful__above { animation: la-qr-code-playful-below 1.2s both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-beam, .la-qr-code-playful.la-on .la-qr-code-playful__fx-beam { animation: la-qr-code-playful-beam 1.2s both, la-qr-code-playful-beam-on 1.2s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__code, .la-qr-code-playful.la-on .la-qr-code-playful__code { animation: la-qr-code-playful-code 1.2s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-smile, .la-qr-code-playful.la-on .la-qr-code-playful__fx-smile { animation: la-qr-code-playful-smile 1.2s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-smile-eye, .la-qr-code-playful.la-on .la-qr-code-playful__fx-smile-eye { animation: la-qr-code-playful-eye 1.2s steps(1, end) both; }
.la-qr-code-playful:hover .la-qr-code-playful__fx-smile-wink, .la-qr-code-playful.la-on .la-qr-code-playful__fx-smile-wink { animation: la-qr-code-playful-wink 1.2s steps(1, end) both; }
@keyframes la-qr-code-playful-below {
  0%, 2.5% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  31.67%, 67.5% { transform: translateY(24.4px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-qr-code-playful-beam {
  0%, 2.5% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  31.67%, 67.5% { transform: translateY(23px); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  97.5%, 100% { transform: translateY(1px); }
}
@keyframes la-qr-code-playful-beam-on {
  0% { opacity: 0; }
  2.5% { opacity: 1; }
  31.67% { opacity: 0; }
  67.5% { opacity: 1; }
  97.5%, 100% { opacity: 0; }
}
@keyframes la-qr-code-playful-code {
  0% { opacity: 1; }
  31.67% { opacity: 0; }
  67.5%, 100% { opacity: 1; }
}
@keyframes la-qr-code-playful-smile {
  0% { opacity: 0; }
  2.5% { opacity: 1; }
  97.5%, 100% { opacity: 0; }
}
@keyframes la-qr-code-playful-eye {
  0% { opacity: 1; }
  41.67% { opacity: 0; }
  58.33% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-qr-code-playful-wink {
  0% { opacity: 0; }
  41.67% { opacity: 1; }
  58.33%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-qr-code-playful .la-qr-code-playful__below, .la-qr-code-playful .la-qr-code-playful__above, .la-qr-code-playful .la-qr-code-playful__fx-beam, .la-qr-code-playful .la-qr-code-playful__code, .la-qr-code-playful .la-qr-code-playful__fx-smile, .la-qr-code-playful .la-qr-code-playful__fx-smile-eye, .la-qr-code-playful .la-qr-code-playful__fx-smile-wink { animation: none !important; } }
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
        <g className="la-qr-code-playful__fx-smile" fill="currentColor" stroke="none">
          <path className="la-qr-code-playful__fx-smile-left" d="M5 4h3v6H5z" />
          <path className="la-qr-code-playful__fx-smile-eye" d="M16 4h3v6h-3z" />
          <path className="la-qr-code-playful__fx-smile-wink" d="M14.5 7H20.5v3h-6z" />
          <path className="la-qr-code-playful__fx-smile-mouth" d="M3 13h3v3h12v-3h3v3h-3v3H6v-3H3z" />
        </g>
      </g>
      <path className="la-qr-code-playful__fx-beam" d="M1.5 0h21" />
    </svg>
  )
}

export default QrCodePlayfulIcon
