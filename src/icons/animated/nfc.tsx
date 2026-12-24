import { type SVGProps, useId } from 'react'

export interface NfcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: the waves fall silent, a phone is held up to the reader, beep, beep, and the waves run out from it, near to far, twice,
// while a tick lights up on its screen: paid. Then the phone is put away and its first wave is back.
const css = `
.la-nfc .la-nfc__fx-phone { opacity: 0; transform-box: view-box; transform-origin: 4.9px 12px; }
.la-nfc .la-nfc__fx-tick { opacity: 0; }
.la-nfc:hover .la-nfc__a, .la-nfc.la-on .la-nfc__a { animation: la-nfc-a 1.25s both; }
.la-nfc:hover .la-nfc__b, .la-nfc.la-on .la-nfc__b { animation: la-nfc-b 1.25s both; }
.la-nfc:hover .la-nfc__c, .la-nfc.la-on .la-nfc__c { animation: la-nfc-c 1.25s both; }
.la-nfc:hover .la-nfc__d, .la-nfc.la-on .la-nfc__d { animation: la-nfc-d 1.25s both; }
.la-nfc:hover .la-nfc__fx-phone, .la-nfc.la-on .la-nfc__fx-phone { animation: la-nfc-phone 1.25s both; }
.la-nfc:hover .la-nfc__fx-tick, .la-nfc.la-on .la-nfc__fx-tick { animation: la-nfc-tick 1.25s both; }
@keyframes la-nfc-a {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  12.4% { opacity: 0; animation-timing-function: steps(1, end); }
  90.4%, 100% { opacity: 1; }
}
@keyframes la-nfc-b {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  8.8% { opacity: 0; animation-timing-function: steps(1, end); }
  29.6% { opacity: 1; animation-timing-function: steps(1, end); }
  44.8% { opacity: 0; animation-timing-function: steps(1, end); }
  55.2%, 100% { opacity: 1; }
}
@keyframes la-nfc-c {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  5.2% { opacity: 0; animation-timing-function: steps(1, end); }
  35.2% { opacity: 1; animation-timing-function: steps(1, end); }
  50.4% { opacity: 0; animation-timing-function: steps(1, end); }
  60.8%, 100% { opacity: 1; }
}
@keyframes la-nfc-d {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  1.6% { opacity: 0; animation-timing-function: steps(1, end); }
  40.8% { opacity: 1; animation-timing-function: steps(1, end); }
  56% { opacity: 0; animation-timing-function: steps(1, end); }
  66.4%, 100% { opacity: 1; }
}
@keyframes la-nfc-phone {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  9.6% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.8%, 23.92% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  24% { opacity: 1; transform: scale(1.07); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.6%, 49.52% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  49.6% { opacity: 1; transform: scale(1.07); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2%, 82.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  90.4% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  90.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-nfc-tick {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  49.6% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.8; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.2%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nfc .la-nfc__a, .la-nfc .la-nfc__b, .la-nfc .la-nfc__c, .la-nfc .la-nfc__d, .la-nfc .la-nfc__fx-phone, .la-nfc .la-nfc__fx-tick { animation: none !important; } }
`

export function NfcIcon({ size = 24, animate, className, ...props }: NfcIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const screenId = `la-nfc-screen-${uid}`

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
      className={`la-nfc${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={screenId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path stroke="black" strokeWidth={1.2} d="M4.1 16.6h1.4" />
          <path className="la-nfc__fx-tick" stroke="black" strokeWidth={1.5} pathLength={1} d="m3.1 11.1 1.3 1.4 2.3-2.9" />
        </mask>
      </defs>
      <path className="la-nfc__a" d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
      <path className="la-nfc__b" d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
      <path className="la-nfc__c" d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
      <path className="la-nfc__d" d="M16.37 2a20.16 20.16 0 0 1 0 20" />
      <g className="la-nfc__fx-phone">
        <rect className="la-nfc__fx-phone-body" x="1" y="5" width="7.6" height="14" rx="2" fill="currentColor" stroke="none" mask={`url(#${screenId})`} />
      </g>
    </svg>
  )
}

export default NfcIcon
