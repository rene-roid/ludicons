import { type SVGProps, useId } from 'react'

export interface LeafyGreenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Chopped for the salad: a kitchen knife comes down across the solid lettuce leaf, chop, chop, chop, working its
// way down from the tip and leaving it in four slices, which close up again.
const css = `
.la-leafy-green { overflow: visible; }
.la-leafy-green .la-leafy-green__fx-knife { opacity: 0; transform-origin: 0 0; }
.la-leafy-green .la-leafy-green__fx-cut-0 { opacity: 0; }
.la-leafy-green .la-leafy-green__fx-cut-1 { opacity: 0; }
.la-leafy-green .la-leafy-green__fx-cut-2 { opacity: 0; }
.la-leafy-green .la-leafy-green__fx-solid { opacity: 0; }
.la-leafy-green:hover .la-leafy-green__fx-knife, .la-leafy-green.la-on .la-leafy-green__fx-knife { animation: la-leafy-green-fx-knife 1.24s both; }
.la-leafy-green:hover .la-leafy-green__fx-cut-0, .la-leafy-green.la-on .la-leafy-green__fx-cut-0 { animation: la-leafy-green-fx-cut-0 1.24s both; }
.la-leafy-green:hover .la-leafy-green__fx-cut-1, .la-leafy-green.la-on .la-leafy-green__fx-cut-1 { animation: la-leafy-green-fx-cut-1 1.24s both; }
.la-leafy-green:hover .la-leafy-green__fx-cut-2, .la-leafy-green.la-on .la-leafy-green__fx-cut-2 { animation: la-leafy-green-fx-cut-2 1.24s both; }
.la-leafy-green:hover .la-leafy-green__fx-solid, .la-leafy-green.la-on .la-leafy-green__fx-solid { animation: la-leafy-green-fx-solid 1.24s both; }
.la-leafy-green:hover .la-leafy-green__rib, .la-leafy-green.la-on .la-leafy-green__rib { animation: la-leafy-green-rib 1.24s both; }
@keyframes la-leafy-green-fx-knife {
  0% { opacity: 0; transform: translate(11.5px, 1.5px) rotate(45deg); animation-timing-function: steps(1, end); }
  4.84% { opacity: 1; transform: translate(11.5px, 1.5px) rotate(45deg); animation-timing-function: ease-out; }
  10.48% { opacity: 1; transform: translate(11.5px, 1.5px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16.94% { opacity: 1; transform: translate(17px, 7px) rotate(45deg); animation-timing-function: steps(1, end); }
  19.76% { opacity: 1; transform: translate(17px, 7px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.42% { opacity: 1; transform: translate(7.2px, 6.8px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  32.26% { opacity: 1; transform: translate(12.2px, 11.8px) rotate(45deg); animation-timing-function: steps(1, end); }
  35.08% { opacity: 1; transform: translate(12.2px, 11.8px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.74% { opacity: 1; transform: translate(2.4px, 11.6px) rotate(45deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.58% { opacity: 1; transform: translate(7.4px, 16.6px) rotate(45deg); animation-timing-function: steps(1, end); }
  50.4% { opacity: 1; transform: translate(7.4px, 16.6px) rotate(45deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.29% { opacity: 1; transform: translate(1.9px, 11.1px) rotate(45deg); animation-timing-function: steps(1, end); }
  61.37% { opacity: 0; transform: translate(11.5px, 1.5px) rotate(45deg); }
  100% { opacity: 0; transform: translate(11.5px, 1.5px) rotate(45deg); }
}
@keyframes la-leafy-green-fx-cut-0 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.13% { opacity: 1; animation-timing-function: steps(1, end); }
  81.45% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-leafy-green-fx-cut-1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.45% { opacity: 1; animation-timing-function: steps(1, end); }
  78.23% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-leafy-green-fx-cut-2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  46.77% { opacity: 1; animation-timing-function: steps(1, end); }
  75% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-leafy-green-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.84% { opacity: 1; animation-timing-function: steps(1, end); }
  83.87% { opacity: 1; animation-timing-function: ease-out; }
  95.97% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-leafy-green-rib {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.84% { opacity: 0; animation-timing-function: steps(1, end); }
  87.1% { opacity: 1; }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-leafy-green .la-leafy-green__fx-knife, .la-leafy-green .la-leafy-green__fx-cut-0, .la-leafy-green .la-leafy-green__fx-cut-1, .la-leafy-green .la-leafy-green__fx-cut-2, .la-leafy-green .la-leafy-green__fx-solid, .la-leafy-green .la-leafy-green__rib { animation: none !important; } }
`

export function LeafyGreenIcon({ size = 24, animate, className, ...props }: LeafyGreenIconProps) {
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
      className={`la-leafy-green${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-leafy-green-knife-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <g className="la-leafy-green__fx-knife" fill="#000" stroke="#000" strokeWidth={2}>
            <path d="M-5.5-5H6.2Q9-3 9.8 0H-5.5zM-11-5h5v2.6h-5z" />
          </g>
        </mask>
        <mask id={`la-leafy-green-cuts-${uid}`} maskUnits="userSpaceOnUse" x="-10" y="-14" width="44" height="50">
          <rect x="-10" y="-14" width="44" height="50" fill="#fff" stroke="none" />
          <path className="la-leafy-green__fx-cut-0" stroke="#000" strokeWidth={2.1} d="M6 -4l22 22" />
          <path className="la-leafy-green__fx-cut-1" stroke="#000" strokeWidth={2.1} d="M1.2 0.8l22 22" />
          <path className="la-leafy-green__fx-cut-2" stroke="#000" strokeWidth={2.1} d="M-3.6 5.6l22 22" />
        </mask>
      </defs>
      <g mask={`url(#la-leafy-green-knife-${uid})`}>
        <g mask={`url(#la-leafy-green-cuts-${uid})`}>
          <path className="la-leafy-green__fx-solid" fill="currentColor" d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22z" />
        </g>
        <g className="la-leafy-green__rib">
          <path d="M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22" />
          <path d="M2 22 17 7" />
        </g>
      </g>
      <g className="la-leafy-green__fx-knife" fill="currentColor" stroke="none">
        <path className="la-leafy-green__fx-knife-blade" d="M-5.5-5H6.2Q9-3 9.8 0H-5.5z" />
        <path className="la-leafy-green__fx-knife-grip" d="M-11.3-5h5v2.6h-5a1.3 1.3 0 0 1 0-2.6z" />
      </g>
    </svg>
  )
}

export default LeafyGreenIcon
