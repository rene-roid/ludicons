import { useId, type SVGProps } from 'react'

export interface ShrimpIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// On the grill: a flame licks up under the shrimp and it cooks through, turning solid segment by segment from the head to the
// tail; the flame goes out and it cools the same way back.
const css = `
.la-shrimp .la-shrimp__fx-flame { opacity: 0; transform-box: view-box; transform-origin: 0 4.5px; }
.la-shrimp .la-shrimp__fx-cook-1, .la-shrimp .la-shrimp__fx-cook-2, .la-shrimp .la-shrimp__fx-cook-3 { opacity: 0; }
.la-shrimp:hover .la-shrimp__fx-flame, .la-shrimp.la-on .la-shrimp__fx-flame { animation: la-shrimp-fx-flame 1.2s both; }
.la-shrimp:hover .la-shrimp__fx-cook-1, .la-shrimp.la-on .la-shrimp__fx-cook-1 { animation: la-shrimp-fx-cook-1 1.2s both; }
.la-shrimp:hover .la-shrimp__fx-cook-2, .la-shrimp.la-on .la-shrimp__fx-cook-2 { animation: la-shrimp-fx-cook-2 1.2s both; }
.la-shrimp:hover .la-shrimp__fx-cook-3, .la-shrimp.la-on .la-shrimp__fx-cook-3 { animation: la-shrimp-fx-cook-3 1.2s both; }
.la-shrimp:hover .la-shrimp__eye, .la-shrimp.la-on .la-shrimp__eye { animation: la-shrimp-eye 1.2s both; }
.la-shrimp:hover .la-shrimp__seam, .la-shrimp.la-on .la-shrimp__seam { animation: la-shrimp-seam 1.2s both; }
.la-shrimp:hover .la-shrimp__tail, .la-shrimp.la-on .la-shrimp__tail { animation: la-shrimp-tail 1.2s both; }
@keyframes la-shrimp-fx-flame {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  3% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18% { opacity: 1; transform: scale(1.06, .86) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26% { opacity: 1; transform: scale(.96, 1.04) skewX(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34% { opacity: 1; transform: scale(1.06, .86) skewX(5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42% { opacity: 1; transform: scale(.96, 1.04) skewX(-5deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  62.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-shrimp-fx-cook-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  22% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@keyframes la-shrimp-fx-cook-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  33% { opacity: 1; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 0; }
}
@keyframes la-shrimp-fx-cook-3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 0; }
}
@keyframes la-shrimp-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  22% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-shrimp-seam {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  33% { opacity: 0; animation-timing-function: steps(1, end); }
  86%, 100% { opacity: 1; }
}
@keyframes la-shrimp-tail {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  44% { opacity: 0; animation-timing-function: steps(1, end); }
  82%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-shrimp .la-shrimp__fx-flame, .la-shrimp .la-shrimp__fx-cook-1, .la-shrimp .la-shrimp__fx-cook-2, .la-shrimp .la-shrimp__fx-cook-3, .la-shrimp .la-shrimp__eye, .la-shrimp .la-shrimp__seam, .la-shrimp .la-shrimp__tail { animation: none !important; } }
`

export function ShrimpIcon({ size = 24, animate, className, ...props }: ShrimpIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-shrimp${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-shrimp-seams-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M10 8a8.5 8.5 0 0 0 0 8M8 16c-2 0-4.5-4-4-6" stroke="#000" strokeWidth={1.3} />
          <circle cx="13.5" cy="12" r="1.4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-shrimp-seams-${id})`}>
        <path className="la-shrimp__fx-cook-1" fill="currentColor" stroke="none" d="M10 8a8.5 8.5 0 0 0 0 8h2a7 7 0 0 0 7-7V8z" />
        <path className="la-shrimp__fx-cook-2" fill="currentColor" stroke="none" d="M4 10c-.5 2 2 6 4 6h2a8.5 8.5 0 0 1 0-8H8.5A6.44 6.44 0 0 0 4 10z" />
        <path className="la-shrimp__fx-cook-3" fill="currentColor" stroke="none" d="M4 10c-.5 2 2 6 4 6h.5a2.5 2.5 0 0 0 0 5 6.5 6.5 0 0 1-5.63-3.25A6.44 6.44 0 0 1 4 10z" />
      </g>
      <path d="M10 2a3.28 3.28 0 0 0 3.227 1.798l6.17-.561A1 1 0 1 1 19.614 8H8.5a6.44 6.44 0 0 0-5.63 9.75A6.5 6.5 0 0 0 8.5 21c1.38 0 2-.5 2.5-1" />
      <path className="la-shrimp__seam" d="M10 8a8.5 8.5 0 0 0 0 8" />
      <path d="M11 22c-.5-.5-1.12-1-2.5-1a1 1 0 0 1 0-5H12a7 7 0 0 0 7-7V8" />
      <path className="la-shrimp__eye" d="M13 12h.01" />
      <path className="la-shrimp__tail" d="M8 16c-2 0-4.5-4-4-6" />
      {/* the flame underneath */}
      <g transform="translate(18.2 19.6) scale(.95)">
        <path className="la-shrimp__fx-flame" fill="currentColor" stroke="none" d="M0-4C.5-2.2 3.1-1 3.1 1.4a3.1 3.1 0 0 1-6.2 0C-3.1.1-2.5-.7-1.9-1.3c.2.8.5 1.1.9 1.1C-.2-.2-.9-2.2 0-4z" />
      </g>
    </svg>
  )
}

export default ShrimpIcon
