import { useId, type SVGProps } from 'react'

export interface DeleteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Wrong code: three characters are typed, then the key goes down and stays down, solid, and they are wiped out one
// after another from the right; the last thing punched through it is the X, and it is let go.
const css = `
.la-delete .la-delete__fx-down, .la-delete .la-delete__fx-d1, .la-delete .la-delete__fx-d2, .la-delete .la-delete__fx-d3 { opacity: 0; }
.la-delete .la-delete__x { transform-box: view-box; transform-origin: 15px 12px; }
.la-delete .la-delete__fx-d1, .la-delete .la-delete__fx-d2, .la-delete .la-delete__fx-d3, .la-delete .la-delete__hole-1, .la-delete .la-delete__hole-2, .la-delete .la-delete__hole-3 { transform-box: fill-box; transform-origin: center; }
.la-delete .la-delete__hole-x { opacity: 0; transform-box: view-box; transform-origin: 15px 12px; }
.la-delete:hover .la-delete__key, .la-delete.la-on .la-delete__key { animation: la-delete-key 1.1s both; }
.la-delete:hover .la-delete__x, .la-delete.la-on .la-delete__x { animation: la-delete-x 1.1s both; }
.la-delete:hover .la-delete__fx-d1, .la-delete.la-on .la-delete__fx-d1 { animation: la-delete-fx-d1 1.1s both; }
.la-delete:hover .la-delete__fx-d2, .la-delete.la-on .la-delete__fx-d2 { animation: la-delete-fx-d2 1.1s both; }
.la-delete:hover .la-delete__fx-d3, .la-delete.la-on .la-delete__fx-d3 { animation: la-delete-fx-d3 1.1s both; }
.la-delete:hover .la-delete__fx-down, .la-delete.la-on .la-delete__fx-down { animation: la-delete-fx-down 1.1s both; }
.la-delete:hover .la-delete__hole-3, .la-delete.la-on .la-delete__hole-3 { animation: la-delete-hole-3 1.1s both; }
.la-delete:hover .la-delete__hole-2, .la-delete.la-on .la-delete__hole-2 { animation: la-delete-hole-2 1.1s both; }
.la-delete:hover .la-delete__hole-1, .la-delete.la-on .la-delete__hole-1 { animation: la-delete-hole-1 1.1s both; }
.la-delete:hover .la-delete__hole-x, .la-delete.la-on .la-delete__hole-x { animation: la-delete-hole-x 1.1s both; }
@keyframes la-delete-key {
  0% { transform: none; animation-timing-function: linear; }
  38.18% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.73% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49.09% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.55% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60.91% { transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.36% { transform: translateY(2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.73% { transform: translateY(1px); animation-timing-function: linear; }
  86.36% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.27% { transform: none; }
  100% { transform: none; }
}
@keyframes la-delete-x {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  8.18% { opacity: 1; transform: scale(.5); animation-timing-function: steps(1, end); }
  8.27% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  86.36% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-delete-fx-d1 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  9.09% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.27% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.91% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-delete-fx-d2 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  16.36% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.55% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.91% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-delete-fx-d3 {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  23.64% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.82% { opacity: 1; transform: none; animation-timing-function: linear; }
  41.82% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  41.91% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-delete-fx-down {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.82% { opacity: 1; animation-timing-function: steps(1, end); }
  86.36% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-delete-hole-3 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48.18% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-delete-hole-2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  60% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-delete-hole-1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  70.91% { opacity: 0; animation-timing-function: steps(1, end); }
  90.91% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-delete-hole-x {
  0% { opacity: 0; transform: scale(.5); animation-timing-function: steps(1, end); }
  73.64% { opacity: 1; transform: scale(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80.91% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-delete .la-delete__key, .la-delete .la-delete__x, .la-delete .la-delete__fx-d1, .la-delete .la-delete__fx-d2, .la-delete .la-delete__fx-d3, .la-delete .la-delete__fx-down, .la-delete .la-delete__hole-3, .la-delete .la-delete__hole-2, .la-delete .la-delete__hole-1, .la-delete .la-delete__hole-x { animation: none !important; } }
`

export function DeleteIcon({ size = 24, animate, className, ...props }: DeleteIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-delete${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-delete-holes-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-delete__hole-1" d="M8.1 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
            <path className="la-delete__hole-2" d="M12.35 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
            <path className="la-delete__hole-3" d="M16.6 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
          </g>
          <path className="la-delete__hole-x" d="m12 9 6 6M18 9l-6 6" stroke="#000" />
        </mask>
      </defs>
      <g className="la-delete__key">
        <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
        <g className="la-delete__x">
          <path d="m12 9 6 6" />
          <path d="m18 9-6 6" />
        </g>
        <g fill="currentColor" stroke="none">
          <path className="la-delete__fx-d1" d="M8.1 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
          <path className="la-delete__fx-d2" d="M12.35 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
          <path className="la-delete__fx-d3" d="M16.6 12a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0-3.2 0" />
        </g>
        <g mask={`url(#la-delete-holes-${uid})`}>
          <path className="la-delete__fx-down" fill="currentColor" d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
        </g>
      </g>
    </svg>
  )
}

export default DeleteIcon
