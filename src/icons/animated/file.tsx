import { type SVGProps, useId } from 'react'

export interface FileIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A sheet of paper is a paper plane waiting to happen: the top corners are folded in, then the sides, it is drawn
// back and thrown, off up into the distance until it is a speck; and there is a fresh sheet on the desk.
const css = `
.la-file .la-file__page { transform-box: view-box; transform-origin: 12px 22px; }
.la-file .la-file__fx-fold { transform-box: view-box; transform-origin: 12px 22px; }
.la-file .la-file__fx-plane { transform-box: view-box; transform-origin: 12px 12px; }
.la-file .la-file__fx-fold, .la-file .la-file__fx-plane { opacity: 0; }
.la-file:hover .la-file__page, .la-file.la-on .la-file__page { animation: la-file-page 1.3s both; }
.la-file:hover .la-file__fx-fold, .la-file.la-on .la-file__fx-fold { animation: la-file-fold 1.3s both; }
.la-file:hover .la-file__fx-plane, .la-file.la-on .la-file__fx-plane { animation: la-file-fly 1.3s both; }
@keyframes la-file-page {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  5.38% { opacity: 1; transform: translate(0px, 0.6px); animation-timing-function: steps(1, end); }
  8.46% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  63.85% { opacity: 1; transform: scale(0.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  84.62%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-fold {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  8.46% { opacity: 1; transform: translate(0px, 0.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.38% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  20%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-fly {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  20% { opacity: 1; transform: rotate(0deg) scale(0.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.69% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  41.54% { opacity: 1; transform: translate(-0.9px, 0.4px) rotate(24deg) scale(0.84); animation-timing-function: linear; }
  43.85% { opacity: 1; transform: translate(-0.9px, 0.4px) rotate(24deg) scale(0.84); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  65.38% { opacity: 1; transform: translate(7.6px, -8px) rotate(48deg) scale(0.12); animation-timing-function: steps(1, end); }
  65.46%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file .la-file__page, .la-file .la-file__fx-fold, .la-file .la-file__fx-plane { animation: none !important; } }
`

export function FileIcon({ size = 24, animate, className, ...props }: FileIconProps) {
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
      className={`la-file${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-crease-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12 -12h48v48h-48z" />
          <path stroke="#000" strokeWidth={1.4} strokeLinecap="butt" d="M12 5.5V20" />
        </mask>
      </defs>
      <g className="la-file__page">
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <g className="la-file__fx-fold">
        <path className="la-file__fx-fold-sheet" d="M6 22a2 2 0 0 1-2-2v-9.5L12 2.5l8 8V20a2 2 0 0 1-2 2zM12 11v11" />
        <path className="la-file__fx-fold-flaps" mask={`url(#la-file-crease-${uid})`} fill="currentColor" d="M12 2.5 4 10.5h8zM12 2.5l8 8h-8z" />
      </g>
      <g className="la-file__fx-plane">
        <path className="la-file__fx-plane-dart" mask={`url(#la-file-crease-${uid})`} fill="currentColor" d="M12 2.5 19.5 21 12 17.5 4.5 21z" />
      </g>
    </svg>
  )
}

export default FileIcon
