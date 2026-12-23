import { useId, type SVGProps } from 'react'

export interface RatIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A wedge of cheese turns up under the rat's nose. It lunges and swallows it whole, and the cheese sits in its belly, still
// wedge-shaped, while it smiles; then it is digested.
const css = `
.la-rat .la-rat__rat { transform-box: view-box; transform-origin: 4px 20px; }
.la-rat .la-rat__fx-cheese { opacity: 0; transform-box: view-box; transform-origin: 20px 20px; }
.la-rat .la-rat__fx-lump, .la-rat .la-rat__fx-smile { opacity: 0; }
.la-rat .la-rat__fx-lump { transform-box: view-box; transform-origin: 8.8px 13.2px; }
.la-rat:hover .la-rat__rat, .la-rat.la-on .la-rat__rat { animation: la-rat-rat 1.2s both; }
.la-rat:hover .la-rat__fx-cheese, .la-rat.la-on .la-rat__fx-cheese { animation: la-rat-fx-cheese 1.2s both; }
.la-rat:hover .la-rat__fx-lump, .la-rat.la-on .la-rat__fx-lump { animation: la-rat-fx-lump 1.2s both; }
.la-rat:hover .la-rat__haunch, .la-rat.la-on .la-rat__haunch { animation: la-rat-haunch 1.2s both; }
.la-rat:hover .la-rat__eye, .la-rat.la-on .la-rat__eye { animation: la-rat-eye 1.2s both; }
.la-rat:hover .la-rat__fx-smile, .la-rat.la-on .la-rat__fx-smile { animation: la-rat-fx-smile 1.2s both; }
@keyframes la-rat-rat {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: rotate(-3deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35% { transform: rotate(6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48%, 100% { transform: none; }
}
@keyframes la-rat-fx-cheese {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13%, 32% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39% { opacity: 1; transform: translate(-1px, -6px) scale(.35); animation-timing-function: steps(1, end); }
  39.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-rat-fx-lump {
  0% { opacity: 0; transform: translate(5px, -2px) scale(.4); animation-timing-function: steps(1, end); }
  43% { opacity: 1; transform: translate(5px, -2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  55%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  91.1%, 100% { opacity: 0; transform: scale(.3); }
}
@keyframes la-rat-haunch {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  43% { opacity: 0; animation-timing-function: steps(1, end); }
  91%, 100% { opacity: 1; }
}
@keyframes la-rat-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  38% { opacity: 0; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 1; }
}
@keyframes la-rat-fx-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  38% { opacity: 1; animation-timing-function: steps(1, end); }
  88%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-rat .la-rat__rat, .la-rat .la-rat__fx-cheese, .la-rat .la-rat__fx-lump, .la-rat .la-rat__haunch, .la-rat .la-rat__eye, .la-rat .la-rat__fx-smile { animation: none !important; } }
`

export function RatIcon({ size = 24, animate, className, ...props }: RatIconProps) {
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
      className={`la-rat${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-rat-holes-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle cx="21.2" cy="19.9" r="1" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-rat-lump-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <circle cx="10.9" cy="13.6" r="1" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-rat__rat">
        <path d="M13 22H4a2 2 0 0 1 0-4h12" />
        <path className="la-rat__haunch" d="M13.236 18a3 3 0 0 0-2.2-5" />
        <path className="la-rat__eye" d="M16 9h.01" />
        <path d="M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3" />
        <path d="M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18" />
        <path className="la-rat__fx-smile" d="M14.9 9.3a1.2 1.2 0 0 1 2.4 0" strokeWidth={1.5} />
        <g className="la-rat__fx-lump">
          <path className="la-rat__fx-lump-wedge" fill="currentColor" strokeWidth={1} mask={`url(#la-rat-lump-${id})`} d="M6.2 15.4v-2.1l6.4-2.7v4.8z" />
        </g>
      </g>
      {/* the cheese */}
      <g className="la-rat__fx-cheese">
        <path className="la-rat__fx-cheese-wedge" fill="currentColor" strokeWidth={1} mask={`url(#la-rat-holes-${id})`} d="M17.6 22.4v-2.3l5.2-3.2v5.5z" />
      </g>
    </svg>
  )
}

export default RatIcon
