import type { SVGProps } from 'react'

export interface LetterZIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Zzz: it has dozed off. Each breath lets the letter sink a little on its baseline and a small z rises out of the crook
// under its arm, growing, and drifts away; two snores and it is up again.
const css = `
.la-letter-z .la-letter-z__letter { transform-box: view-box; transform-origin: 12px 20px; }
.la-letter-z .la-letter-z__fx-a, .la-letter-z .la-letter-z__fx-b { opacity: 0; transform-box: view-box; transform-origin: 19.5px 12px; }
.la-letter-z:hover .la-letter-z__letter, .la-letter-z.la-on .la-letter-z__letter { animation: la-letter-z-breathe 1.2s both; }
.la-letter-z:hover .la-letter-z__fx-a, .la-letter-z.la-on .la-letter-z__fx-a { animation: la-letter-z-snore-a 1.2s both; }
.la-letter-z:hover .la-letter-z__fx-b, .la-letter-z.la-on .la-letter-z__fx-b { animation: la-letter-z-snore-b 1.2s both; }
@keyframes la-letter-z-breathe {
  0% { transform: none; animation-timing-function: ease-in-out; }
  22% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  42% { transform: none; animation-timing-function: ease-in-out; }
  64% { transform: scaleY(.9); animation-timing-function: ease-in-out; }
  90%, 100% { transform: none; }
}
@keyframes la-letter-z-snore-a {
  0%, 6% { opacity: 0; transform: translate(-4px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  6.1% { opacity: 1; transform: translate(-4px, 3px) scale(.3); animation-timing-function: ease-out; }
  28% { opacity: 1; transform: none; animation-timing-function: linear; }
  40% { opacity: 1; transform: translate(.6px, -1.4px); animation-timing-function: ease-in-out; }
  48%, 100% { opacity: 0; transform: translate(1px, -3px); }
}
@keyframes la-letter-z-snore-b {
  0%, 48% { opacity: 0; transform: translate(-4px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  48.1% { opacity: 1; transform: translate(-4px, 3px) scale(.3); animation-timing-function: ease-out; }
  70% { opacity: 1; transform: none; animation-timing-function: linear; }
  84% { opacity: 1; transform: translate(.6px, -1.4px); animation-timing-function: ease-in-out; }
  93%, 100% { opacity: 0; transform: translate(1px, -3px); }
}
@media (prefers-reduced-motion: reduce) { .la-letter-z .la-letter-z__letter, .la-letter-z .la-letter-z__fx-a, .la-letter-z .la-letter-z__fx-b { animation: none !important; } }
`

export function LetterZIcon({ size = 24, animate, className, ...props }: LetterZIconProps) {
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
      className={`la-letter-z${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-letter-z__letter" d="M6 4h11.5a.5.5 0 0 1 .387.817L6.114 19.183a.5.5 0 0 0 .387.817H18" />
      <path className="la-letter-z__fx-a" strokeWidth={1.6} d="M17.2 9.2h4.6l-4.6 5.6h4.6" />
      <path className="la-letter-z__fx-b" strokeWidth={1.6} d="M17.2 9.2h4.6l-4.6 5.6h4.6" />
    </svg>
  )
}

export default LetterZIcon
