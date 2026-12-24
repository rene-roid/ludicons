import { type SVGProps, useId } from 'react'

export interface FingerprintPatternIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Touch ID: a scan line sweeps down over the finger, reading it ridge by ridge, and where it has been there is a
// padlock; the print matches, so the shackle springs open, click; then the line sweeps back up and leaves the
// fingerprint as it was.
const css = `
.la-fingerprint-pattern .la-fingerprint-pattern__fx-beam { opacity: 0; transform-box: view-box; transform-origin: 12px 1px; }
.la-fingerprint-pattern .la-fingerprint-pattern__fx-lock { opacity: 0; }
.la-fingerprint-pattern .la-fingerprint-pattern__fx-lock-shackle { transform-box: view-box; transform-origin: 17px 11px; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__print, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__print { animation: la-fingerprint-pattern-print 1.25s both; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__fx-lock, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__fx-lock { animation: la-fingerprint-pattern-lock 1.25s steps(1, end) both; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__reveal, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__reveal { animation: la-fingerprint-pattern-reveal 1.25s both; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__fx-beam, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__fx-beam { animation: la-fingerprint-pattern-beam 1.25s both; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__fx-lock-shackle, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__fx-lock-shackle { animation: la-fingerprint-pattern-open 1.25s both; }
.la-fingerprint-pattern:hover .la-fingerprint-pattern__fx-lock-body, .la-fingerprint-pattern.la-on .la-fingerprint-pattern__fx-lock-body { animation: la-fingerprint-pattern-thud 1.25s both; }
@keyframes la-fingerprint-pattern-print {
  0%, 9.9% { transform: none; animation-timing-function: steps(1, end); }
  10% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  36% { transform: translateY(25px); animation-timing-function: steps(1, end); }
  36.1% { transform: translateY(28px); animation-timing-function: steps(1, end); }
  63% { transform: translateY(25px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88% { transform: translateY(3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-fingerprint-pattern-reveal {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  36% { transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 55.5% { transform: translateY(28px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63% { transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-fingerprint-pattern-lock {
  0% { opacity: 0; }
  10% { opacity: 1; }
  88%, 100% { opacity: 0; }
}
@keyframes la-fingerprint-pattern-beam {
  0% { opacity: 0; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  1% { opacity: 1; transform: scaleX(.05); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .5, 1); }
  36% { opacity: 1; transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44% { opacity: 1; transform: translateY(22px) scaleX(.05); animation-timing-function: steps(1, end); }
  44.1% { opacity: 0; transform: translateY(22px) scaleX(.05); animation-timing-function: steps(1, end); }
  55% { opacity: 1; transform: translateY(22px) scaleX(.05); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  63% { opacity: 1; transform: translateY(22px); animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { opacity: 1; transform: scaleX(.05); animation-timing-function: steps(1, end); }
  98.1%, 100% { opacity: 0; transform: scaleX(.05); }
}
@keyframes la-fingerprint-pattern-open {
  0%, 38.46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.15% { transform: translateY(-1.5px) rotate(14deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-fingerprint-pattern-thud {
  0%, 38.46% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.08% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.31%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-fingerprint-pattern .la-fingerprint-pattern__print, .la-fingerprint-pattern .la-fingerprint-pattern__fx-lock, .la-fingerprint-pattern .la-fingerprint-pattern__reveal, .la-fingerprint-pattern .la-fingerprint-pattern__fx-beam, .la-fingerprint-pattern .la-fingerprint-pattern__fx-lock-shackle, .la-fingerprint-pattern .la-fingerprint-pattern__fx-lock-body { animation: none !important; } }
`

export function FingerprintPatternIcon({ size = 24, animate, className, ...props }: FingerprintPatternIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const belowId = `la-fingerprint-pattern-below-${uid}`
  const aboveId = `la-fingerprint-pattern-above-${uid}`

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
      className={`la-fingerprint-pattern${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={belowId}>
          <rect className="la-fingerprint-pattern__print" x="-2" y="-2" width="28" height="28" />
        </clipPath>
        <clipPath id={aboveId}>
          <rect className="la-fingerprint-pattern__reveal" x="-2" y="-29" width="28" height="28" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${belowId})`}>
        <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
        <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
        <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
        <path d="M2 12a10 10 0 0 1 18-6" />
        <path d="M2 16h.01" />
        <path d="M21.8 16c.2-2 .131-5.354 0-6" />
        <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
        <path d="M8.65 22c.21-.66.45-1.32.57-2" />
        <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
      </g>
      <g clipPath={`url(#${aboveId})`}>
        <g className="la-fingerprint-pattern__fx-lock">
          <path className="la-fingerprint-pattern__fx-lock-shackle" d="M7 11V9a5 5 0 0 1 10 0v2" />
          <path className="la-fingerprint-pattern__fx-lock-body" fillRule="evenodd" fill="currentColor" stroke="none" d="M5 10h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2zm7 3.4a1.7 1.7 0 0 0-.8 3.2v1.6a.8.8 0 0 0 1.6 0v-1.6a1.7 1.7 0 0 0-.8-3.2z" />
        </g>
      </g>
      <path className="la-fingerprint-pattern__fx-beam" d="M1 1h22" />
    </svg>
  )
}

export default FingerprintPatternIcon
