import { type SVGProps, useId } from 'react'

export interface PackagePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// This way up: the pen goes over to the box and draws a big arrow on its side, following the slope of the face, and goes back to its
// corner; then the whole side turns solid with the arrow shining out of it in white, like a proper label, before it is gone.
// The pen, drawn fatter in a mask, keeps a clear edge while it is over the box.
const css = `
.la-package-pen .la-package-pen__fx-whole, .la-package-pen .la-package-pen__fx-seam, .la-package-pen .la-package-pen__fx-a, .la-package-pen .la-package-pen__fx-ah, .la-package-pen .la-package-pen__fx-side, .la-package-pen .la-package-pen__fx-cut { opacity: 0; }
.la-package-pen:hover .la-package-pen__notched, .la-package-pen.la-on .la-package-pen__notched, .la-package-pen:hover .la-package-pen__seam, .la-package-pen.la-on .la-package-pen__seam { animation: la-package-pen-notched 1.35s both; }
.la-package-pen:hover .la-package-pen__fx-whole, .la-package-pen.la-on .la-package-pen__fx-whole, .la-package-pen:hover .la-package-pen__fx-seam, .la-package-pen.la-on .la-package-pen__fx-seam { animation: la-package-pen-whole 1.35s both; }
.la-package-pen:hover .la-package-pen__pen, .la-package-pen.la-on .la-package-pen__pen { animation: la-package-pen-pen 1.35s both; }
.la-package-pen:hover .la-package-pen__fx-a, .la-package-pen.la-on .la-package-pen__fx-a { animation: la-package-pen-a 1.35s both; }
.la-package-pen:hover .la-package-pen__fx-ah, .la-package-pen.la-on .la-package-pen__fx-ah { animation: la-package-pen-ah 1.35s both; }
.la-package-pen:hover .la-package-pen__fx-side, .la-package-pen.la-on .la-package-pen__fx-side, .la-package-pen:hover .la-package-pen__fx-cut, .la-package-pen.la-on .la-package-pen__fx-cut { animation: la-package-pen-side 1.35s both; }
@keyframes la-package-pen-notched {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.44% { opacity: 0; animation-timing-function: steps(1, end); }
  57.78%, 100% { opacity: 1; }
}
@keyframes la-package-pen-whole {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; animation-timing-function: steps(1, end); }
  57.78%, 100% { opacity: 0; }
}
@keyframes la-package-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56% { transform: translate(-5.6px, -5.0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(-5.6px, -11.1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: translate(-8.1px, -10.0px); animation-timing-function: linear; }
  40% { transform: translate(-5.6px, -11.1px); animation-timing-function: linear; }
  46.67% { transform: translate(-3.1px, -7.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62.96%, 100% { transform: none; }
}
@keyframes la-package-pen-a {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: linear; }
  26.67%, 59.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.26%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-pen-ah {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  33.33% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: linear; }
  46.67%, 59.19% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  59.26%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-package-pen-side {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  59.26% { opacity: 1; animation-timing-function: steps(1, end); }
  86.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-package-pen .la-package-pen__notched, .la-package-pen .la-package-pen__fx-whole, .la-package-pen .la-package-pen__seam, .la-package-pen .la-package-pen__fx-seam, .la-package-pen .la-package-pen__pen, .la-package-pen .la-package-pen__fx-a, .la-package-pen .la-package-pen__fx-ah, .la-package-pen .la-package-pen__fx-side, .la-package-pen .la-package-pen__fx-cut { animation: none !important; } }
`

export function PackagePenIcon({ size = 24, animate, className, ...props }: PackagePenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-package-pen-halo-${uid}`
  const arrowsId = `la-package-pen-arrows-${uid}`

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
      className={`la-package-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-package-pen__pen" fill="black" stroke="black" strokeWidth={4.4} d="M16.511 21.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" />
        </mask>
        <mask id={arrowsId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-package-pen__fx-cut" stroke="black" strokeWidth={1.8} d="M7.5 18.3L7.5 12.2M5.0 13.3L7.5 12.2L10.0 16.1" />
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <path className="la-package-pen__notched" d="M21 9.114V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l5.087 2.907" />
        <path className="la-package-pen__fx-whole" d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path className="la-package-pen__seam" d="M12 14.34V12l8.71-5" />
        <path className="la-package-pen__fx-seam" d="M12 22V12l8.71-5" />
        <path d="M3.29 7 12 12" />
        <path d="m7.5 4.27 9 5.15" />
        <g strokeWidth={1.8}>
          <path className="la-package-pen__fx-a" pathLength={1} d="M7.5 18.3L7.5 12.2" />
          <path className="la-package-pen__fx-ah" pathLength={1} d="M5.0 13.3L7.5 12.2L10.0 16.1" />
        </g>
      </g>
      <g mask={`url(#${arrowsId})`}>
        <path className="la-package-pen__fx-side" fill="currentColor" d="M3 7 12 12v3L9.8 17.2 9 21 4 17.7 3 16z" />
      </g>
      <path className="la-package-pen__pen" d="M16.511 21.141a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 1 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .599.626z" />
    </svg>
  )
}

export default PackagePenIcon
