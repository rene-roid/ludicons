import { useId, type SVGProps } from 'react'

export interface SmartphoneNfcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: the waves are drawn in and a card reader comes up in their place; the phone, screen lit, is tapped on it,
// beep, the reader shows a big tick, and the phone sends out its waves again, one, two, three.
const css = `
.la-smartphone-nfc .la-smartphone-nfc__fx-reader, .la-smartphone-nfc .la-smartphone-nfc__fx-lit, .la-smartphone-nfc .la-smartphone-nfc__fx-tick { opacity: 0; }
.la-smartphone-nfc .la-smartphone-nfc__fx-reader-in { transform-box: view-box; transform-origin: 18.2px 14px; }
.la-smartphone-nfc:hover .la-smartphone-nfc__w1, .la-smartphone-nfc.la-on .la-smartphone-nfc__w1 { animation: la-smartphone-nfc-w1 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__w2, .la-smartphone-nfc.la-on .la-smartphone-nfc__w2 { animation: la-smartphone-nfc-w2 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__w3, .la-smartphone-nfc.la-on .la-smartphone-nfc__w3 { animation: la-smartphone-nfc-w3 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-lit, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-lit { animation: la-smartphone-nfc-fx-lit 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__phone, .la-smartphone-nfc.la-on .la-smartphone-nfc__phone { animation: la-smartphone-nfc-phone 1.2s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-reader, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-reader { animation: la-smartphone-nfc-fx-reader 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-reader-in, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-reader-in { animation: la-smartphone-nfc-fx-reader-in 1.2s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__keys, .la-smartphone-nfc.la-on .la-smartphone-nfc__keys { animation: la-smartphone-nfc-keys 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-tick, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-tick { animation: la-smartphone-nfc-fx-tick 1.2s steps(1, end) both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-tick-in, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-tick-in { animation: la-smartphone-nfc-fx-tick-in 1.2s both; }
@keyframes la-smartphone-nfc-w1 {
  0% { opacity: 1; }
  10% { opacity: 0; }
  80%, 100% { opacity: 1; }
}
@keyframes la-smartphone-nfc-w2 {
  0% { opacity: 1; }
  6.67% { opacity: 0; }
  85.83%, 100% { opacity: 1; }
}
@keyframes la-smartphone-nfc-w3 {
  0% { opacity: 1; }
  3.33% { opacity: 0; }
  91.67%, 100% { opacity: 1; }
}
@keyframes la-smartphone-nfc-fx-lit {
  0% { opacity: 0; }
  16.67% { opacity: 1; }
  75%, 100% { opacity: 0; }
}
@keyframes la-smartphone-nfc-phone {
  0% { transform: none; animation-timing-function: steps(1, end); }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25.83% { transform: translateX(-.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.83% { transform: translateX(2.6px); animation-timing-function: steps(1, end); }
  53.33% { transform: translateX(2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71.67%, 100% { transform: none; }
}
@keyframes la-smartphone-nfc-fx-reader {
  0% { opacity: 0; }
  10.83% { opacity: 1; }
  78.33%, 100% { opacity: 0; }
}
@keyframes la-smartphone-nfc-fx-reader-in {
  0% { transform: scale(.5); animation-timing-function: steps(1, end); }
  10.83% { transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: none; animation-timing-function: steps(1, end); }
  35.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  39.17% { transform: translateX(.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.17% { transform: none; animation-timing-function: steps(1, end); }
  71.67% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78.33%, 100% { transform: scale(.4); }
}
@keyframes la-smartphone-nfc-keys {
  0% { opacity: 1; }
  35.83% { opacity: 0; }
  100% { opacity: 1; }
}
@keyframes la-smartphone-nfc-fx-tick {
  0% { opacity: 0; }
  37.5% { opacity: 1; }
  100% { opacity: 0; }
}
@keyframes la-smartphone-nfc-fx-tick-in {
  0% { stroke-dashoffset: .75; animation-timing-function: steps(1, end); }
  37.5% { stroke-dashoffset: .75; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  50%, 100% { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-nfc .la-smartphone-nfc__w1, .la-smartphone-nfc .la-smartphone-nfc__w2, .la-smartphone-nfc .la-smartphone-nfc__w3, .la-smartphone-nfc .la-smartphone-nfc__fx-lit, .la-smartphone-nfc .la-smartphone-nfc__phone, .la-smartphone-nfc .la-smartphone-nfc__fx-reader, .la-smartphone-nfc .la-smartphone-nfc__fx-reader-in, .la-smartphone-nfc .la-smartphone-nfc__keys, .la-smartphone-nfc .la-smartphone-nfc__fx-tick, .la-smartphone-nfc .la-smartphone-nfc__fx-tick-in { animation: none !important; } }
`

export function SmartphoneNfcIcon({ size = 24, animate, className, ...props }: SmartphoneNfcIconProps) {
  const id = `la-smartphone-nfc-${useId().replace(/\W/g, '')}`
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
      className={`la-smartphone-nfc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-smartphone-nfc__keys" fill="#000" stroke="none">
            <path d="M16.2 5.8h4.4v4.4h-4.4z" />
            <path d="M15.7 12.6h1.7v1.7h-1.7zM19.4 12.6h1.7v1.7h-1.7zM15.7 16.2h1.7v1.7h-1.7zM19.4 16.2h1.7v1.7h-1.7z" />
          </g>
          <g className="la-smartphone-nfc__fx-tick" stroke="#000" strokeWidth={2.2}>
            <path className="la-smartphone-nfc__fx-tick-in" pathLength={1} strokeDasharray="1.05 1.05" d="m15.6 12.4 2 2.2 3.4-4.6" />
          </g>
        </mask>
      </defs>
      <g className="la-smartphone-nfc__phone">
        <rect width="7" height="12" x="2" y="6" rx="2" />
        <path className="la-smartphone-nfc__fx-lit" fill="currentColor" stroke="none" fillRule="evenodd" d="M4 6h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM3.6 8.4v3h3.8v-3z" />
      </g>
      <g className="la-smartphone-nfc__w1"><path d="M13 8.32a7.43 7.43 0 0 1 0 7.36" /></g>
      <g className="la-smartphone-nfc__w2"><path d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58" /></g>
      <g className="la-smartphone-nfc__w3"><path d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" /></g>
      <g className="la-smartphone-nfc__fx-reader" fill="currentColor" stroke="none">
        <g className="la-smartphone-nfc__fx-reader-in">
          <rect className="la-smartphone-nfc__fx-reader-in-art" mask={`url(#${id}-face)`} x="13.2" y="3" width="9.8" height="18" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default SmartphoneNfcIcon
