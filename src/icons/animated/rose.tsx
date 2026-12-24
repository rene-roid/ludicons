import { type SVGProps, useId } from 'react'

export interface RoseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Painting the roses red: a brush sweeps to and fro down the white bloom and leaves it covered in solid paint,
// with the petals showing through; one fat drip runs off it and falls, and the rose dries to its outline.
const css = `
.la-rose { overflow: visible; }
.la-rose .la-rose__fx-brush { opacity: 0; transform-origin: 0 0; }
.la-rose .la-rose__fx-paint { opacity: 0; }
.la-rose .la-rose__fx-lines { opacity: 0; }
.la-rose .la-rose__fx-drip { opacity: 0; transform-box: view-box; transform-origin: 17.5px 15px; }
.la-rose:hover .la-rose__fx-brush, .la-rose.la-on .la-rose__fx-brush { animation: la-rose-fx-brush 1.28s both; }
.la-rose:hover .la-rose__reveal, .la-rose.la-on .la-rose__reveal { animation: la-rose-reveal 1.28s both; }
.la-rose:hover .la-rose__fx-paint, .la-rose.la-on .la-rose__fx-paint { animation: la-rose-fx-paint 1.28s both; }
.la-rose:hover .la-rose__fx-lines, .la-rose.la-on .la-rose__fx-lines { animation: la-rose-fx-lines 1.28s both; }
.la-rose:hover .la-rose__fx-drip, .la-rose.la-on .la-rose__fx-drip { animation: la-rose-fx-drip 1.28s both; }
@keyframes la-rose-fx-brush {
  0% { opacity: 0; transform: translate(14px, 1.5px) scale(.3); animation-timing-function: steps(1, end); }
  4.69% { opacity: 1; transform: translate(14px, 1.5px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14.84% { opacity: 1; transform: translate(11.5px, 3.6px); animation-timing-function: linear; }
  21.78% { opacity: 1; transform: translate(19px, 3.2px); animation-timing-function: linear; }
  29.73% { opacity: 1; transform: translate(11.6px, 7.6px); animation-timing-function: linear; }
  36.94% { opacity: 1; transform: translate(19.4px, 8px); animation-timing-function: linear; }
  44.2% { opacity: 1; transform: translate(12.4px, 11.6px); animation-timing-function: linear; }
  50% { opacity: 1; transform: translate(18.6px, 12.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  60.16% { opacity: 1; transform: translate(22px, 17px) scale(.3); animation-timing-function: steps(1, end); }
  60.23% { opacity: 0; transform: translate(14px, 1.5px) scale(.3); }
  100% { opacity: 0; transform: translate(14px, 1.5px) scale(.3); }
}
@keyframes la-rose-reveal {
  0% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  14.84% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 1.02; animation-timing-function: linear; }
  50% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
  100% { stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-rose-fx-paint {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.28% { opacity: 1; animation-timing-function: steps(1, end); }
  82.81% { opacity: 1; animation-timing-function: ease-out; }
  95.31% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-rose-fx-lines {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.84% { opacity: 1; animation-timing-function: steps(1, end); }
  82.81% { opacity: 1; animation-timing-function: ease-out; }
  95.31% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-rose-fx-drip {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  48.44% { opacity: 1; transform: scale(.3); animation-timing-function: ease-out; }
  60.16% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  75% { opacity: 1; transform: translate(0px, 5.2px); animation-timing-function: steps(1, end); }
  75.08% { opacity: 0; transform: scale(.3); }
  100% { opacity: 0; transform: scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-rose .la-rose__fx-brush, .la-rose .la-rose__reveal, .la-rose .la-rose__fx-paint, .la-rose .la-rose__fx-lines, .la-rose .la-rose__fx-drip { animation: none !important; } }
`

export function RoseIcon({ size = 24, animate, className, ...props }: RoseIconProps) {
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
      className={`la-rose${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-rose-stroke-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <path className="la-rose__reveal" pathLength={1} stroke="#fff" strokeWidth={6.5} d="M11.5 3.6L19 3.2L11.6 7.6L19.4 8L12.4 11.6L18.6 12.6" />
        </mask>
        <mask id={`la-rose-petals-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g mask={`url(#la-rose-stroke-${uid})`}>
            <path className="la-rose__fx-lines" stroke="#000" strokeWidth={1.5} d="M12.7 4.2A4 4 0 0 0 16 10.1h1a2.1 2.1 0 1 0-2-2.6" />
          </g>
        </mask>
        <mask id={`la-rose-brush-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g className="la-rose__fx-brush">
            <path fill="#000" stroke="#000" strokeWidth={2.6} d="M0 0 .5 4.5 6 12.5 8 11.3 3.7 2.6z" />
          </g>
        </mask>
      </defs>
      <path d="M4.5 17c2.8-.5 4.4 0 5.5.8s1.8 2.2 2.3 3.7c-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2" />
      <path d="M9.77 12C4 15 2 22 2 22" />
      <g mask={`url(#la-rose-brush-${uid})`}>
        <g mask={`url(#la-rose-petals-${uid})`}>
        <path d="M17 10h-1a4 4 0 1 1 4-4v.534" />
        <path d="M17 6h1a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31" />
        <circle cx="17" cy="8" r="2" />
        <g mask={`url(#la-rose-stroke-${uid})`}>
          <path className="la-rose__fx-paint" fill="currentColor" d="M18 6a4 4 0 0 1 1.42 7.74l-2.29.87a6 6 0 0 1-5.339-10.68l2.069-1.31A4 4 0 0 1 20 6v.6z" />
        </g>
        </g>
      </g>
      <path className="la-rose__fx-drip" fill="currentColor" stroke="none" d="M17.5 14.4c.9 1.5 1.6 2.3 1.6 3.3a1.6 1.6 0 0 1-3.2 0c0-1 .7-1.8 1.6-3.3z" />
      <g className="la-rose__fx-brush" fill="currentColor" stroke="none">
        <path className="la-rose__fx-brush-hair" d="M-.6-1C1.5-.6 3.6.4 4.2 2.5L1.3 4.2C-.3 3-.6 1-.6-1z" />
        <path className="la-rose__fx-brush-grip" d="M1.9 5.1 4.7 3.4 8.5 10.8a1.2 1.2 0 0 1-2.1 1.2z" />
      </g>
    </svg>
  )
}

export default RoseIcon
