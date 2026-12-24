import { type SVGProps } from 'react'

export interface NfcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Contactless: the waves draw in to a short line of marks, and then the signal goes out: one after another,
// from near to far, they open out to their full reach.
const css = `
.la-nfc:hover .la-nfc__one, .la-nfc.la-on .la-nfc__one { animation: la-nfc-one 1s both; }
.la-nfc:hover .la-nfc__two, .la-nfc.la-on .la-nfc__two { animation: la-nfc-two 1s both; }
.la-nfc:hover .la-nfc__three, .la-nfc.la-on .la-nfc__three { animation: la-nfc-three 1s both; }
.la-nfc:hover .la-nfc__four, .la-nfc.la-on .la-nfc__four { animation: la-nfc-four 1s both; }
@keyframes la-nfc-one {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 31% { stroke-dasharray: 0.32 3; stroke-dashoffset: -0.34; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  72% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: steps(1, end); }
  72.1%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-nfc-two {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 39% { stroke-dasharray: 0.2 3; stroke-dashoffset: -0.4; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  80% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: steps(1, end); }
  80.1%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-nfc-three {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 47% { stroke-dasharray: 0.15 3; stroke-dashoffset: -0.425; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  88% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: steps(1, end); }
  88.1%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@keyframes la-nfc-four {
  0% { stroke-dasharray: none; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  0.1% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26%, 55% { stroke-dasharray: 0.12 3; stroke-dashoffset: -0.44; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  96% { stroke-dasharray: 0.998 3; stroke-dashoffset: -0.001; animation-timing-function: steps(1, end); }
  96.1%, 100% { stroke-dasharray: none; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nfc .la-nfc__one, .la-nfc .la-nfc__two, .la-nfc .la-nfc__three, .la-nfc .la-nfc__four { animation: none !important; } }
`

export function NfcIcon({ size = 24, animate, className, ...props }: NfcIconProps) {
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
      <path className="la-nfc__one" pathLength={1} d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
      <path className="la-nfc__two" pathLength={1} d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
      <path className="la-nfc__three" pathLength={1} d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
      <path className="la-nfc__four" pathLength={1} d="M16.37 2a20.16 20.16 0 0 1 0 20" />
    </svg>
  )
}

export default NfcIcon
