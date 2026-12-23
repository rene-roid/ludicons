import { useId, type SVGProps } from 'react'

export interface MangoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Mango hedgehog: it ripens from the stem until the flesh is solid, a knife scores it four times into a grid of
// cubes, and the cubes are eaten one by one down to the skin.
const css = `
.la-mango .la-mango__fx-ripe { opacity: 0; transform-box: view-box; transform-origin: 17px 6px; }
.la-mango .la-mango__fx-cubes { opacity: 0; }
.la-mango .la-mango__fx-cut-1 { opacity: 0; }
.la-mango .la-mango__fx-cut-2 { opacity: 0; }
.la-mango .la-mango__fx-cut-3 { opacity: 0; }
.la-mango .la-mango__fx-cut-4 { opacity: 0; }
.la-mango:hover .la-mango__fx-ripe, .la-mango.la-on .la-mango__fx-ripe { animation: la-mango-ripe 1.2s both; }
.la-mango:hover .la-mango__fx-cubes, .la-mango.la-on .la-mango__fx-cubes { animation: la-mango-cubes 1.2s both; }
.la-mango:hover .la-mango__fx-cut-1, .la-mango.la-on .la-mango__fx-cut-1 { animation: la-mango-cut-1 1.2s both; }
.la-mango:hover .la-mango__fx-cut-2, .la-mango.la-on .la-mango__fx-cut-2 { animation: la-mango-cut-2 1.2s both; }
.la-mango:hover .la-mango__fx-cut-3, .la-mango.la-on .la-mango__fx-cut-3 { animation: la-mango-cut-3 1.2s both; }
.la-mango:hover .la-mango__fx-cut-4, .la-mango.la-on .la-mango__fx-cut-4 { animation: la-mango-cut-4 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-1, .la-mango.la-on .la-mango__fx-cubes-1 { animation: la-mango-cubes-1 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-2, .la-mango.la-on .la-mango__fx-cubes-2 { animation: la-mango-cubes-2 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-3, .la-mango.la-on .la-mango__fx-cubes-3 { animation: la-mango-cubes-3 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-4, .la-mango.la-on .la-mango__fx-cubes-4 { animation: la-mango-cubes-4 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-5, .la-mango.la-on .la-mango__fx-cubes-5 { animation: la-mango-cubes-5 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-6, .la-mango.la-on .la-mango__fx-cubes-6 { animation: la-mango-cubes-6 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-7, .la-mango.la-on .la-mango__fx-cubes-7 { animation: la-mango-cubes-7 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-8, .la-mango.la-on .la-mango__fx-cubes-8 { animation: la-mango-cubes-8 1.2s both; }
.la-mango:hover .la-mango__fx-cubes-9, .la-mango.la-on .la-mango__fx-cubes-9 { animation: la-mango-cubes-9 1.2s both; }
@keyframes la-mango-ripe {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  22% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  46%, 100% { opacity: 0; transform: none; }
}
@keyframes la-mango-cubes {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46% { opacity: 1; animation-timing-function: steps(1, end); }
  92%, 100% { opacity: 0; }
}
@keyframes la-mango-cut-1 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  24% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  31%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-2 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  28.5% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  35.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-3 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  33% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  40%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cut-4 {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  37.5% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  44.5%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-mango-cubes-1 {
  0%, 54% { opacity: 1; animation-timing-function: steps(1, end); }
  54.1%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-2 {
  0%, 57.6% { opacity: 1; animation-timing-function: steps(1, end); }
  57.7%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-3 {
  0%, 61.2% { opacity: 1; animation-timing-function: steps(1, end); }
  61.3%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-4 {
  0%, 64.8% { opacity: 1; animation-timing-function: steps(1, end); }
  64.9%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-5 {
  0%, 68.4% { opacity: 1; animation-timing-function: steps(1, end); }
  68.5%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-6 {
  0%, 72% { opacity: 1; animation-timing-function: steps(1, end); }
  72.1%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-7 {
  0%, 75.6% { opacity: 1; animation-timing-function: steps(1, end); }
  75.7%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-8 {
  0%, 79.2% { opacity: 1; animation-timing-function: steps(1, end); }
  79.3%, 100% { opacity: 0; }
}
@keyframes la-mango-cubes-9 {
  0%, 82.8% { opacity: 1; animation-timing-function: steps(1, end); }
  82.9%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-mango .la-mango__fx-ripe, .la-mango .la-mango__fx-cubes, .la-mango .la-mango__fx-cut-1, .la-mango .la-mango__fx-cut-2, .la-mango .la-mango__fx-cut-3, .la-mango .la-mango__fx-cut-4, .la-mango .la-mango__fx-cubes-1, .la-mango .la-mango__fx-cubes-2, .la-mango .la-mango__fx-cubes-3, .la-mango .la-mango__fx-cubes-4, .la-mango .la-mango__fx-cubes-5, .la-mango .la-mango__fx-cubes-6, .la-mango .la-mango__fx-cubes-7, .la-mango .la-mango__fx-cubes-8, .la-mango .la-mango__fx-cubes-9 { animation: none !important; } }
`

export function MangoIcon({ size = 24, animate, className, ...props }: MangoIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const skin = `la-mango-skin-${id}`
  const cuts = `la-mango-cuts-${id}`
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
      className={`la-mango${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={skin}>
          <path d="M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z" />
        </clipPath>
        <mask id={cuts} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-mango__fx-cut-1" pathLength={1} stroke="#000" strokeWidth={1.6} d="M20.2 1.4L1.8 19.8" />
          <path className="la-mango__fx-cut-2" pathLength={1} stroke="#000" strokeWidth={1.6} d="M23.8 5.0L5.4 23.4" />
          <path className="la-mango__fx-cut-3" pathLength={1} stroke="#000" strokeWidth={1.6} d="M5.4 1.4L23.8 19.8" />
          <path className="la-mango__fx-cut-4" pathLength={1} stroke="#000" strokeWidth={1.6} d="M1.8 5.0L20.2 23.4" />
        </mask>
      </defs>
      <g mask={`url(#${cuts})`}>
        <g clipPath={`url(#${skin})`}>
          <circle className="la-mango__fx-ripe" cx="17" cy="6" r="21" fill="currentColor" stroke="none" />
          <g className="la-mango__fx-cubes">
            <path className="la-mango__fx-cubes-1" fill="currentColor" stroke="none" d="M12.8 -7.4L20.9 0.7 12.8 8.9 4.7 0.7z" />
            <path className="la-mango__fx-cubes-2" fill="currentColor" stroke="none" d="M20.9 0.7L24.5 4.3 16.3 12.4 12.8 8.9z" />
            <path className="la-mango__fx-cubes-3" fill="currentColor" stroke="none" d="M4.7 0.7L12.8 8.9 9.3 12.4 1.1 4.3z" />
            <path className="la-mango__fx-cubes-4" fill="currentColor" stroke="none" d="M24.5 4.3L32.6 12.4 24.5 20.5 16.3 12.4z" />
            <path className="la-mango__fx-cubes-5" fill="currentColor" stroke="none" d="M12.8 8.9L16.3 12.4 12.8 15.9 9.3 12.4z" />
            <path className="la-mango__fx-cubes-6" fill="currentColor" stroke="none" d="M1.1 4.3L9.3 12.4 1.1 20.5 -7.0 12.4z" />
            <path className="la-mango__fx-cubes-7" fill="currentColor" stroke="none" d="M16.3 12.4L24.5 20.5 20.9 24.1 12.8 15.9z" />
            <path className="la-mango__fx-cubes-8" fill="currentColor" stroke="none" d="M9.3 12.4L12.8 15.9 4.7 24.1 1.1 20.5z" />
            <path className="la-mango__fx-cubes-9" fill="currentColor" stroke="none" d="M12.8 15.9L20.9 24.1 12.8 32.2 4.7 24.1z" />
          </g>
        </g>
      </g>
      <path d="m17 6 3-3" />
      <path d="M7 22a4 4 0 0 1-2.62-7.023A2 2 0 0 0 5 13.383V10a8 8 0 1 1 16 0A12 12 0 0 1 9 22z" />
    </svg>
  )
}

export default MangoIcon
