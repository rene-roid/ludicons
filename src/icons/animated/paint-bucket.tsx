import type { SVGProps } from 'react'

export interface PaintBucketIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pours: the bucket rocks back, then tips over its lip and a fat stream of paint pours out and splashes down where the
// drop was; the bucket rights itself, the tail of the stream falls away and one last drop falls from the lip into its place.
const css = `
.la-paint-bucket .la-paint-bucket__bucket { transform-box: view-box; transform-origin: 10.5px 11px; }
.la-paint-bucket .la-paint-bucket__level { transform-box: view-box; transform-origin: 10.5px 12px; }
.la-paint-bucket .la-paint-bucket__drop { transform-box: view-box; transform-origin: 20px 16.5px; }
.la-paint-bucket .la-paint-bucket__fx-stream, .la-paint-bucket .la-paint-bucket__fx-pool { opacity: 0; }
.la-paint-bucket .la-paint-bucket__fx-pool { transform-box: view-box; transform-origin: 20px 23px; }
.la-paint-bucket:hover .la-paint-bucket__bucket, .la-paint-bucket.la-on .la-paint-bucket__bucket { animation: la-paint-bucket-tip 1.2s both; }
.la-paint-bucket:hover .la-paint-bucket__level, .la-paint-bucket.la-on .la-paint-bucket__level { animation: la-paint-bucket-level 1.2s both; }
.la-paint-bucket:hover .la-paint-bucket__drop, .la-paint-bucket.la-on .la-paint-bucket__drop { animation: la-paint-bucket-drop 1.2s both; }
.la-paint-bucket:hover .la-paint-bucket__fx-stream, .la-paint-bucket.la-on .la-paint-bucket__fx-stream { animation: la-paint-bucket-stream 1.2s both; }
.la-paint-bucket:hover .la-paint-bucket__fx-pool, .la-paint-bucket.la-on .la-paint-bucket__fx-pool { animation: la-paint-bucket-pool 1.2s both; }
@keyframes la-paint-bucket-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: rotate(-12deg); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  32%, 54% { transform: rotate(20deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-paint-bucket-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { transform: rotate(12deg) scaleX(.9); animation-timing-function: cubic-bezier(.6, 0, .4, 1); }
  32%, 54% { transform: rotate(-20deg) scaleX(.86); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-paint-bucket-stream {
  0%, 29.9% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  30% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  38%, 56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  66% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.95; animation-timing-function: steps(1, end); }
  66.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.05; }
}
@keyframes la-paint-bucket-pool {
  0%, 36.9% { opacity: 0; transform: scale(.5, .4); animation-timing-function: steps(1, end); }
  37% { opacity: 1; transform: scale(.5, .4); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  50%, 65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .8, .6); }
  71% { opacity: 1; transform: scale(.2, .2); animation-timing-function: steps(1, end); }
  71.1%, 100% { opacity: 0; transform: scale(.2, .2); }
}
@keyframes la-paint-bucket-drop {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  36%, 71.9% { opacity: 0; transform: translateY(-2px) scale(.5); animation-timing-function: steps(1, end); }
  72% { opacity: 1; transform: translateY(-2px) scale(.5); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  88%, 100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-paint-bucket .la-paint-bucket__bucket, .la-paint-bucket .la-paint-bucket__level, .la-paint-bucket .la-paint-bucket__drop, .la-paint-bucket .la-paint-bucket__fx-stream, .la-paint-bucket .la-paint-bucket__fx-pool { animation: none !important; } }
`

export function PaintBucketIcon({ size = 24, animate, className, ...props }: PaintBucketIconProps) {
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
      className={`la-paint-bucket${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-paint-bucket__bucket">
        <path d="M11 7 6 2" />
        <path className="la-paint-bucket__level" d="M18.992 12H2.041" />
        <path d="m8.5 4.5 2.148-2.148a1.205 1.205 0 0 1 1.704 0l7.296 7.296a1.205 1.205 0 0 1 0 1.704l-7.592 7.592a3.615 3.615 0 0 1-5.112 0l-3.888-3.888a3.615 3.615 0 0 1 0-5.112L5.67 7.33" />
      </g>
      <path className="la-paint-bucket__drop" d="M21.145 18.38A3.34 3.34 0 0 1 20 16.5a3.3 3.3 0 0 1-1.145 1.88c-.575.46-.855 1.02-.855 1.595A2 2 0 0 0 20 22a2 2 0 0 0 2-2.025c0-.58-.285-1.13-.855-1.595" />
      {/* the poured paint and where it lands */}
      <path className="la-paint-bucket__fx-stream" pathLength={1} strokeWidth={3.6} d="M20.6 15.6V21" />
      <path className="la-paint-bucket__fx-pool" d="M16.4 23a3.6 3.2 0 0 1 7.2 0z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default PaintBucketIcon
