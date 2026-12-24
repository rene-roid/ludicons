import { useId, type SVGProps } from 'react'

export interface ContactRoundPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Contact us: a headset drops onto their head and they are on the line, a cheerful face talking away into the
// microphone, bla bla, before it is taken off again.
const css = `
.la-contact-round-playful .la-contact-round-playful__fx-headset, .la-contact-round-playful .la-contact-round-playful__fx-face, .la-contact-round-playful .la-contact-round-playful__fx-face-smile, .la-contact-round-playful .la-contact-round-playful__fx-face-talk { opacity: 0; }
.la-contact-round-playful:hover .la-contact-round-playful__body, .la-contact-round-playful.la-on .la-contact-round-playful__body { animation: la-contact-round-playful-body 1.2s both; }
.la-contact-round-playful:hover .la-contact-round-playful__head, .la-contact-round-playful.la-on .la-contact-round-playful__head { animation: la-contact-round-playful-head 1.2s both; }
.la-contact-round-playful:hover .la-contact-round-playful__fx-headset, .la-contact-round-playful.la-on .la-contact-round-playful__fx-headset { animation: la-contact-round-playful-fx-headset 1.2s both; }
.la-contact-round-playful:hover .la-contact-round-playful__fx-face, .la-contact-round-playful.la-on .la-contact-round-playful__fx-face { animation: la-contact-round-playful-fx-face 1.2s both; }
.la-contact-round-playful:hover .la-contact-round-playful__fx-face-smile, .la-contact-round-playful.la-on .la-contact-round-playful__fx-face-smile { animation: la-contact-round-playful-fx-face-smile 1.2s both; }
.la-contact-round-playful:hover .la-contact-round-playful__fx-face-talk, .la-contact-round-playful.la-on .la-contact-round-playful__fx-face-talk { animation: la-contact-round-playful-fx-face-talk 1.2s both; }
@keyframes la-contact-round-playful-body {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.67% { transform: translateY(4px); animation-timing-function: linear; }
  80% { transform: translateY(4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { transform: none; }
  100% { transform: none; }
}
@keyframes la-contact-round-playful-head {
  0% { transform: none; animation-timing-function: linear; }
  22.5% { transform: none; animation-timing-function: steps(1, end); }
  22.58% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.5% { transform: none; }
  100% { transform: none; }
}
@keyframes la-contact-round-playful-fx-headset {
  0% { opacity: 0; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateY(-16px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.5% { opacity: 1; transform: none; animation-timing-function: linear; }
  75.83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90% { opacity: 1; transform: translateY(-16px); animation-timing-function: steps(1, end); }
  90.08% { opacity: 0; transform: translateY(-16px); }
  100% { opacity: 0; transform: translateY(-16px); }
}
@keyframes la-contact-round-playful-fx-face {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  75% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-contact-round-playful-fx-face-smile {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  35.83% { opacity: 0; animation-timing-function: steps(1, end); }
  42.5% { opacity: 1; animation-timing-function: steps(1, end); }
  49.17% { opacity: 0; animation-timing-function: steps(1, end); }
  55.83% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-contact-round-playful-fx-face-talk {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  35.83% { opacity: 1; animation-timing-function: steps(1, end); }
  42.5% { opacity: 0; animation-timing-function: steps(1, end); }
  49.17% { opacity: 1; animation-timing-function: steps(1, end); }
  55.83% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-contact-round-playful .la-contact-round-playful__body, .la-contact-round-playful .la-contact-round-playful__head, .la-contact-round-playful .la-contact-round-playful__fx-headset, .la-contact-round-playful .la-contact-round-playful__fx-face, .la-contact-round-playful .la-contact-round-playful__fx-face-smile, .la-contact-round-playful .la-contact-round-playful__fx-face-talk { animation: none !important; } }
`

export function ContactRoundPlayfulIcon({ size = 24, animate, className, ...props }: ContactRoundPlayfulIconProps) {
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
      className={`la-contact-round-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-contact-round-playful-card-${uid}`}><path d="M3 4h18v17H3z" /></clipPath>
      </defs>
      <path d="M16 2v2" />
      <path d="M8 2v2" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <g clipPath={`url(#la-contact-round-playful-card-${uid})`}>
        <path className="la-contact-round-playful__body" d="M17.915 21a6 6 0 1 0-12 0" />
        <g className="la-contact-round-playful__head">
          <circle cx="12" cy="11" r="4" />
          <g className="la-contact-round-playful__fx-face">
            <path className="la-contact-round-playful__fx-face-eyes" strokeWidth={1.6} d="M10.6 10.2h.01M13.4 10.2h.01" />
            <path className="la-contact-round-playful__fx-face-smile" strokeWidth={1.3} d="M10.6 12q1.4 1.2 2.8 0" />
            <ellipse className="la-contact-round-playful__fx-face-talk" cx="12" cy="12.4" rx="1.3" ry="1.1" fill="currentColor" stroke="none" />
          </g>
          <g className="la-contact-round-playful__fx-headset">
            <path className="la-contact-round-playful__fx-headset-band" d="M8 11a4 4 0 0 1 8 0" />
            <path className="la-contact-round-playful__fx-headset-cups" fill="currentColor" strokeWidth={1.6} d="M6.2 9.4h1.2v3.4H6.2zM16.6 9.4h1.2v3.4h-1.2z" />
            <path className="la-contact-round-playful__fx-headset-boom" strokeWidth={1.4} d="M17.6 13c0 2.4-1.2 3.9-3.2 4.3" />
            <circle className="la-contact-round-playful__fx-headset-mic" cx="13.8" cy="17.3" r="1.1" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ContactRoundPlayfulIcon
