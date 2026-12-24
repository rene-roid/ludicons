import { type SVGProps, useId } from 'react'

export interface SignpostIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Which way? The board lights up solid and points left, no, right, and settles it by pointing both ways at once,
// which is what it says; then the light runs out through its two tips.
const css = `
.la-signpost .la-signpost__fx-lit { opacity: 0; }
.la-signpost .la-signpost__drain { transform-box: view-box; transform-origin: 12px 9.5px; transform: scaleX(0); }
.la-signpost:hover .la-signpost__board, .la-signpost.la-on .la-signpost__board { animation: la-signpost-board 1.15s both; }
.la-signpost:hover .la-signpost__fx-lit, .la-signpost.la-on .la-signpost__fx-lit { animation: la-signpost-lit 1.15s both; }
.la-signpost:hover .la-signpost__run, .la-signpost.la-on .la-signpost__run { animation: la-signpost-run 1.15s both; }
.la-signpost:hover .la-signpost__drain, .la-signpost.la-on .la-signpost__drain { animation: la-signpost-drain 1.15s both; }
.la-signpost:hover .la-signpost__left, .la-signpost.la-on .la-signpost__left { animation: la-signpost-left 1.15s both; }
.la-signpost:hover .la-signpost__right, .la-signpost.la-on .la-signpost__right { animation: la-signpost-right 1.15s both; }
@keyframes la-signpost-board {
  0% { transform: none; animation-timing-function: linear; }
  13.91% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20.87% { transform: translateX(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.3% { transform: none; animation-timing-function: linear; }
  43.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.43% { transform: translateX(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.87%, 100% { transform: none; }
}
@keyframes la-signpost-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  5.22% { opacity: 1; animation-timing-function: steps(1, end); }
  94.78%, 100% { opacity: 0; }
}
@keyframes la-signpost-run {
  0% { transform: translateX(24px); animation-timing-function: linear; }
  5.22% { transform: translateX(24px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  19.13%, 100% { transform: none; }
}
@keyframes la-signpost-drain {
  0% { transform: scaleX(0); animation-timing-function: linear; }
  80.87% { transform: scaleX(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.78%, 100% { transform: scaleX(1); }
}
@keyframes la-signpost-left {
  0% { transform: translateX(22px); animation-timing-function: linear; }
  5.22% { transform: translateX(22px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.61% { transform: none; animation-timing-function: linear; }
  35.65% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.61% { transform: translateX(-22px); animation-timing-function: steps(1, end); }
  64.35%, 100% { transform: none; }
}
@keyframes la-signpost-right {
  0% { transform: translateX(-22px); animation-timing-function: linear; }
  40.87% { transform: translateX(-22px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.17%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-signpost .la-signpost__board, .la-signpost .la-signpost__fx-lit, .la-signpost .la-signpost__run, .la-signpost .la-signpost__drain, .la-signpost .la-signpost__left, .la-signpost .la-signpost__right { animation: none !important; } }
`

export function SignpostIcon({ size = 24, animate, className, ...props }: SignpostIconProps) {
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
      className={`la-signpost${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-signpost-run-${uid}`}><rect className="la-signpost__run" x="0" y="0" width="24" height="24" /></clipPath>
        <mask id={`la-signpost-arrow-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000" strokeWidth={1.8}>
            <path className="la-signpost__left" d="M17 9.5H6.8m2.4-2.4L6.8 9.5l2.4 2.4" />
            <path className="la-signpost__right" d="M7 9.5h10.2m-2.4-2.4 2.4 2.4-2.4 2.4" />
          </g>
          <rect className="la-signpost__drain" width="24" height="24" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M12 13v8" />
      <path d="M12 3v3" />
      <g className="la-signpost__board">
        <g clipPath={`url(#la-signpost-run-${uid})`}>
          <path className="la-signpost__fx-lit" fill="currentColor" mask={`url(#la-signpost-arrow-${uid})`} d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z" />
        </g>
        <path d="M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z" />
      </g>
    </svg>
  )
}

export default SignpostIcon
