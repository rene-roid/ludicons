import { type SVGProps, useId } from 'react'

export interface ScanLinePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Scanned in: the brackets spread, the line runs up to the top, then all the way down, and row by row a cat
// appears behind it; the brackets snap in, got you, and it blinks. The line runs back up, takes the cat with it
// and settles in the middle.
const css = `
.la-scan-line-playful .la-scan-line-playful__frame { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-line-playful .la-scan-line-playful__eyes { transform-box: view-box; transform-origin: 12px 12px; }
.la-scan-line-playful .la-scan-line-playful__fx-cat { opacity: 0; }
.la-scan-line-playful:hover .la-scan-line-playful__frame, .la-scan-line-playful.la-on .la-scan-line-playful__frame { animation: la-scan-line-playful-frame 1.55s both; }
.la-scan-line-playful:hover .la-scan-line-playful__line, .la-scan-line-playful.la-on .la-scan-line-playful__line { animation: la-scan-line-playful-line 1.55s both; }
.la-scan-line-playful:hover .la-scan-line-playful__done, .la-scan-line-playful.la-on .la-scan-line-playful__done { animation: la-scan-line-playful-done 1.55s both; }
.la-scan-line-playful:hover .la-scan-line-playful__fx-cat, .la-scan-line-playful.la-on .la-scan-line-playful__fx-cat { animation: la-scan-line-playful-show-cat 1.55s both; }
.la-scan-line-playful:hover .la-scan-line-playful__eyes, .la-scan-line-playful.la-on .la-scan-line-playful__eyes { animation: la-scan-line-playful-eyes 1.55s both; }
@keyframes la-scan-line-playful-frame {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9.677% { transform: scale(1.1); animation-timing-function: linear; }
  40.645% { transform: scale(1.1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.516% { transform: scale(0.94); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55.484%, 100% { transform: none; }
}
@keyframes la-scan-line-playful-line {
  0% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.903% { transform: translateY(-6.8px); animation-timing-function: linear; }
  16.774% { transform: translateY(-6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.29% { transform: translateY(6.8px); animation-timing-function: linear; }
  69.677% { transform: translateY(6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.806% { transform: translateY(-6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.774% { transform: translateY(0px); animation-timing-function: steps(1, end); }
  99.355%, 100% { transform: none; }
}
@keyframes la-scan-line-playful-done {
  0% { transform: translateY(0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.903% { transform: translateY(-6.8px); animation-timing-function: linear; }
  16.774% { transform: translateY(-6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.29% { transform: translateY(6.8px); animation-timing-function: linear; }
  69.677% { transform: translateY(6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.806% { transform: translateY(-6.8px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.774% { transform: translateY(0px); animation-timing-function: steps(1, end); }
  99.355%, 100% { transform: none; }
}
@keyframes la-scan-line-playful-show-cat {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.903% { opacity: 1; animation-timing-function: steps(1, end); }
  85.806%, 100% { opacity: 0; }
}
@keyframes la-scan-line-playful-eyes {
  0% { transform: none; animation-timing-function: linear; }
  54.194% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  56.774% { transform: scale(1, .12); animation-timing-function: linear; }
  60% { transform: scale(1, .12); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.226%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-scan-line-playful .la-scan-line-playful__frame, .la-scan-line-playful .la-scan-line-playful__line, .la-scan-line-playful .la-scan-line-playful__done, .la-scan-line-playful .la-scan-line-playful__fx-cat, .la-scan-line-playful .la-scan-line-playful__eyes { animation: none !important; } }
`

export function ScanLinePlayfulIcon({ size = 24, animate, className, ...props }: ScanLinePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-scan-line-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-scan-line-playful-done-${uid}`}>
          <path className="la-scan-line-playful__done" d="M0-12h24v24H0z" />
        </clipPath>
        <mask id={`la-scan-line-playful-face-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-scan-line-playful__eyes">
            <ellipse cx="9.2" cy="12" rx="1.2" ry="1.7" fill="#000" stroke="none" />
            <ellipse cx="14.8" cy="12" rx="1.2" ry="1.7" fill="#000" stroke="none" />
          </g>
          <path fill="#000" stroke="none" d="M10.9 14.4h2.2L12 15.7z" />
          <path className="la-scan-line-playful__line" stroke="#000" strokeWidth="4" d="M5 12h14" />
        </mask>
      </defs>
      <g className="la-scan-line-playful__frame">
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      </g>
      <g mask={`url(#la-scan-line-playful-face-${uid})`}>
        <g clipPath={`url(#la-scan-line-playful-done-${uid})`}>
          <path className="la-scan-line-playful__fx-cat" fill="currentColor" stroke="none" d="m6.9 6.2 3 2.1a7.6 7.6 0 0 1 4.2 0l3-2.1c.9-.6 1.5-.1 1.5.8v6.2c0 2.9-2.9 4.9-6.6 4.9s-6.6-2-6.6-4.9V7c0-.9.6-1.4 1.5-.8z" />
        </g>
      </g>
      <path className="la-scan-line-playful__line" d="M7 12h10" />
    </svg>
  )
}

export default ScanLinePlayfulIcon
