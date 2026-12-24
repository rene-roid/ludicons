import { type SVGProps, useId } from 'react'

export interface SmartphoneNfcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Contactless: the waves close up one after another towards the phone, which fills solid from the side they came
// in; after a beat the phone opens up again and sends the waves out, from near to far.
const css = `
.la-smartphone-nfc .la-smartphone-nfc__fx-paid { opacity: 0; }
.la-smartphone-nfc:hover .la-smartphone-nfc__near, .la-smartphone-nfc.la-on .la-smartphone-nfc__near { animation: la-smartphone-nfc-near 1.05s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__mid, .la-smartphone-nfc.la-on .la-smartphone-nfc__mid { animation: la-smartphone-nfc-mid 1.05s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__far, .la-smartphone-nfc.la-on .la-smartphone-nfc__far { animation: la-smartphone-nfc-far 1.05s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fx-paid, .la-smartphone-nfc.la-on .la-smartphone-nfc__fx-paid { animation: la-smartphone-nfc-fx-paid 1.05s both; }
.la-smartphone-nfc:hover .la-smartphone-nfc__fill, .la-smartphone-nfc.la-on .la-smartphone-nfc__fill { animation: la-smartphone-nfc-fill 1.05s both; }
@keyframes la-smartphone-nfc-near {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  27.62% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  27.71% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  53.33% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  74.29%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-smartphone-nfc-mid {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  20.95% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  21.05% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  62.86% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  83.81%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-smartphone-nfc-far {
  0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  14.29% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  14.38% { opacity: 0; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: steps(1, end); }
  72.38% { opacity: 1; stroke-dasharray: 0.02 3; stroke-dashoffset: -0.49; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  93.33%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-smartphone-nfc-fx-paid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  19.05% { opacity: 1; animation-timing-function: steps(1, end); }
  76.19%, 100% { opacity: 0; }
}
@keyframes la-smartphone-nfc-fill {
  0%, 19.05% { transform: translate(8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.95%, 51.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  75.24% { transform: translate(8px, 0px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-smartphone-nfc .la-smartphone-nfc__near, .la-smartphone-nfc .la-smartphone-nfc__mid, .la-smartphone-nfc .la-smartphone-nfc__far, .la-smartphone-nfc .la-smartphone-nfc__fx-paid, .la-smartphone-nfc .la-smartphone-nfc__fill { animation: none !important; } }
`

export function SmartphoneNfcIcon({ size = 24, animate, className, ...props }: SmartphoneNfcIconProps) {
  const id = `la-smartphone-nfc-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
        <clipPath id={`${id}-fill`}>
          <rect className="la-smartphone-nfc__fill" x="1.5" y="5" width="8" height="14" />
        </clipPath>
      </defs>
      <rect width="7" height="12" x="2" y="6" rx="2" />
      <g clipPath={`url(#${id}-fill)`}>
        <rect className="la-smartphone-nfc__fx-paid" fill="currentColor" stroke="none" x="2" y="6" width="7" height="12" rx="2" />
      </g>
      <path className="la-smartphone-nfc__near" pathLength={1} d="M13 8.32a7.43 7.43 0 0 1 0 7.36" />
      <path className="la-smartphone-nfc__mid" pathLength={1} d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58" />
      <path className="la-smartphone-nfc__far" pathLength={1} d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
    </svg>
  )
}

export default SmartphoneNfcIcon
