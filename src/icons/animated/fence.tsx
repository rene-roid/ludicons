import { type SVGProps, useId } from 'react'

export interface FenceIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A coat of paint: a brush runs down the pickets one after another, leaving each one solid behind it, and goes on
// down out of sight; then the wet paint slides off and the fence is bare again.
const css = `
.la-fence { overflow: visible; }
.la-fence .la-fence__fx-brush, .la-fence .la-fence__fx-paint0, .la-fence .la-fence__fx-paint1, .la-fence .la-fence__fx-paint2 { opacity: 0; }
.la-fence:hover .la-fence__fx-brush, .la-fence.la-on .la-fence__fx-brush { animation: la-fence-fx-brush-show 1.2s steps(1, end) both, la-fence-fx-brush 1.2s both; }
.la-fence:hover .la-fence__fx-paint0, .la-fence.la-on .la-fence__fx-paint0 { animation: la-fence-fx-paint0-show 1.2s steps(1, end) both, la-fence-fx-paint0 1.2s both; }
.la-fence:hover .la-fence__fx-paint1, .la-fence.la-on .la-fence__fx-paint1 { animation: la-fence-fx-paint1-show 1.2s steps(1, end) both, la-fence-fx-paint1 1.2s both; }
.la-fence:hover .la-fence__fx-paint2, .la-fence.la-on .la-fence__fx-paint2 { animation: la-fence-fx-paint2-show 1.2s steps(1, end) both, la-fence-fx-paint2 1.2s both; }
@keyframes la-fence-fx-brush-show {
  0% { opacity: 0; }
  5% { opacity: 1; }
  83.33% { opacity: 0; }
}
@keyframes la-fence-fx-brush {
  0% { transform: translate(4px, 7.5px); }
  5% { transform: translate(4px, 7.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { transform: translate(4px, 19.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.33% { transform: translate(12px, 7.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: translate(12px, 19.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  51.67% { transform: translate(20px, 7.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { transform: translate(20px, 19.5px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  70% { transform: translate(20px, 19.5px); animation-timing-function: cubic-bezier(.4, 0, .8, .7); }
  83.33%, 100% { transform: translate(20px, 34.5px); }
}
@keyframes la-fence-fx-paint0-show {
  0% { opacity: 0; }
  5.67% { opacity: 1; }
  94.17% { opacity: 0; }
}
@keyframes la-fence-fx-paint0 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; }
  5% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  78.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
}
@keyframes la-fence-fx-paint1-show {
  0% { opacity: 0; }
  29% { opacity: 1; }
  94.17% { opacity: 0; }
}
@keyframes la-fence-fx-paint1 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; }
  28.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  78.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
}
@keyframes la-fence-fx-paint2-show {
  0% { opacity: 0; }
  52.33% { opacity: 1; }
  94.17% { opacity: 0; }
}
@keyframes la-fence-fx-paint2 {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; }
  51.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .92; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  68.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
  78.33% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.58% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
  100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -.98; }
}
@media (prefers-reduced-motion: reduce) { .la-fence .la-fence__fx-brush, .la-fence .la-fence__fx-paint0, .la-fence .la-fence__fx-paint1, .la-fence .la-fence__fx-paint2 { animation: none !important; } }
`

export function FenceIcon({ size = 24, animate, className, ...props }: FenceIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-fence-halo-${uid}`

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
      className={`la-fence${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-fence__fx-brush" fill="black" stroke="black" strokeWidth={2.4} d="M-2.7-4.2H2.7V-.5Q1.8.2.9-.3T-.9-.2T-2.7-.5zM-2.7-5.1v-.7a.9.9 0 0 1 .9-.9H-.8L-1.2-10a1.2 1.2 0 0 1 2.4 0L.8-6.7H1.8a.9.9 0 0 1 .9.9v.7z" />
        </mask>
        <clipPath id={`${haloId}-ground`}>
          <path d="M-4-14h32v36H-4z" />
        </clipPath>
      </defs>
      <g mask={`url(#${haloId})`}>
        <path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
        <path d="M6 8h4" />
        <path d="M6 18h4" />
        <path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
        <path d="M14 8h4" />
        <path d="M14 18h4" />
        <path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
        <path className="la-fence__fx-paint0" pathLength={1} strokeWidth={2.6} d="M4 5.5v14" />
        <path className="la-fence__fx-paint1" pathLength={1} strokeWidth={2.6} d="M12 5.5v14" />
        <path className="la-fence__fx-paint2" pathLength={1} strokeWidth={2.6} d="M20 5.5v14" />
      </g>
      <g clipPath={`url(#${haloId}-ground)`}>
        <path className="la-fence__fx-brush" fill="currentColor" stroke="none" d="M-2.7-4.2H2.7V-.5Q1.8.2.9-.3T-.9-.2T-2.7-.5zM-2.7-5.1v-.7a.9.9 0 0 1 .9-.9H-.8L-1.2-10a1.2 1.2 0 0 1 2.4 0L.8-6.7H1.8a.9.9 0 0 1 .9.9v.7z" />
      </g>
    </svg>
  )
}

export default FenceIcon
