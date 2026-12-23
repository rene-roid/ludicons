import type { SVGProps } from 'react'

export interface NfcIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Tap to pay: the waves fold back into the first one, which presses back like a card touching the reader, and
// the signal bursts out again: each wave shoots from the source to its own place, the farthest first.
const css = `
.la-nfc .la-nfc__w1, .la-nfc .la-nfc__w2, .la-nfc .la-nfc__w3, .la-nfc .la-nfc__w4 { transform-box: view-box; transform-origin: -.8px 12px; }
.la-nfc:hover .la-nfc__w4, .la-nfc.la-on .la-nfc__w4 { animation: la-nfc-w4 0.95s linear both; }
.la-nfc:hover .la-nfc__w3, .la-nfc.la-on .la-nfc__w3 { animation: la-nfc-w3 0.95s linear both; }
.la-nfc:hover .la-nfc__w2, .la-nfc.la-on .la-nfc__w2 { animation: la-nfc-w2 0.95s linear both; }
.la-nfc:hover .la-nfc__w1, .la-nfc.la-on .la-nfc__w1 { animation: la-nfc-w1 0.95s linear both; }
@keyframes la-nfc-w4 {
  0% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  2.71% { opacity: 1; transform: scale(.968); stroke-width: 2.067; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  5.43% { opacity: 1; transform: scale(.936); stroke-width: 2.138; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  8.14% { opacity: 1; transform: scale(.903); stroke-width: 2.214; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  8.15%, 39.52% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  39.53% { opacity: 1; transform: scale(.513); stroke-width: 3.902; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  45.12% { opacity: 1; transform: scale(.702); stroke-width: 2.85; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  50.7% { opacity: 1; transform: scale(.842); stroke-width: 2.377; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  56.28% { opacity: 1; transform: scale(.935); stroke-width: 2.139; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  61.86% { opacity: 1; transform: scale(.986); stroke-width: 2.029; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  67.44%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-nfc-w3 {
  0%, 6.98% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  9.69% { opacity: 1; transform: scale(.96); stroke-width: 2.084; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  12.41% { opacity: 1; transform: scale(.92); stroke-width: 2.174; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  15.12% { opacity: 1; transform: scale(.88); stroke-width: 2.274; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  15.13%, 48.83% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  48.84% { opacity: 1; transform: scale(.642); stroke-width: 3.116; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  53.72% { opacity: 1; transform: scale(.781); stroke-width: 2.561; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  58.6% { opacity: 1; transform: scale(.884); stroke-width: 2.263; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  63.49% { opacity: 1; transform: scale(.952); stroke-width: 2.1; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  68.37% { opacity: 1; transform: scale(.99); stroke-width: 2.021; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  73.26%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-nfc-w2 {
  0%, 13.95% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  16.66% { opacity: 1; transform: scale(.946); stroke-width: 2.114; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  19.38% { opacity: 1; transform: scale(.892); stroke-width: 2.242; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  22.09% { opacity: 1; transform: scale(.838); stroke-width: 2.386; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  22.1%, 58.13% { opacity: 0; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  58.14% { opacity: 1; transform: scale(.858); stroke-width: 2.332; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  65.12% { opacity: 1; transform: scale(.942); stroke-width: 2.124; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  72.09% { opacity: 1; transform: scale(.987); stroke-width: 2.026; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  79.07%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@keyframes la-nfc-w1 {
  0%, 20.93% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  23.26% { opacity: 1; transform: scale(.863); stroke-width: 2.317; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  25.58% { opacity: 1; transform: scale(.762); stroke-width: 2.625; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  27.91% { opacity: 1; transform: scale(.694); stroke-width: 2.882; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  30.23% { opacity: 1; transform: scale(.657); stroke-width: 3.043; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  32.56%, 37.21% { opacity: 1; transform: scale(.647); stroke-width: 3.091; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  38.37% { opacity: 1; transform: scale(.661); stroke-width: 3.025; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  39.53% { opacity: 1; transform: scale(.704); stroke-width: 2.843; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  40.7% { opacity: 1; transform: scale(.774); stroke-width: 2.584; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  41.86% { opacity: 1; transform: scale(.873); stroke-width: 2.291; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
  43.02%, 100% { opacity: 1; transform: none; stroke-width: 2; stroke-dasharray: 1.1 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-nfc .la-nfc__w4, .la-nfc .la-nfc__w3, .la-nfc .la-nfc__w2, .la-nfc .la-nfc__w1 { animation: none !important; } }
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
      <path className="la-nfc__w1" pathLength={1} d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
      <path className="la-nfc__w2" pathLength={1} d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
      <path className="la-nfc__w3" pathLength={1} d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
      <path className="la-nfc__w4" pathLength={1} d="M16.37 2a20.16 20.16 0 0 1 0 20" />
    </svg>
  )
}

export default NfcIcon
