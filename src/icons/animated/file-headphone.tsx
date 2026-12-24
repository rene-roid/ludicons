import type { SVGProps } from 'react'

export interface FileHeadphoneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A song on file: the left cup thumps and a quaver jumps out onto the page, the right cup thumps and a beamed pair takes its
// place, then both cups thump together and the notes hop on the beat (as in headphones).
const css = `
.la-file-headphone__fx-cup-l { transform-box: view-box; transform-origin: 5px 17px; }
.la-file-headphone__fx-cup-r { transform-box: view-box; transform-origin: 11px 17px; }
.la-file-headphone__fx-note-1, .la-file-headphone__fx-note-2 { transform-box: view-box; transform-origin: 0 0; }
.la-file-headphone__fx-cup-l, .la-file-headphone__fx-cup-r, .la-file-headphone__fx-note-1, .la-file-headphone__fx-note-2 { opacity: 0; }
.la-file-headphone:hover .la-file-headphone__fx-cup-l, .la-file-headphone.la-on .la-file-headphone__fx-cup-l { animation: la-file-headphone-cup-l 1.2s both; }
.la-file-headphone:hover .la-file-headphone__fx-cup-r, .la-file-headphone.la-on .la-file-headphone__fx-cup-r { animation: la-file-headphone-cup-r 1.2s both; }
.la-file-headphone:hover .la-file-headphone__fx-note-1, .la-file-headphone.la-on .la-file-headphone__fx-note-1 { animation: la-file-headphone-note-1 1.2s both; }
.la-file-headphone:hover .la-file-headphone__fx-note-2, .la-file-headphone.la-on .la-file-headphone__fx-note-2 { animation: la-file-headphone-note-2 1.2s both; }
@keyframes la-file-headphone-cup-l {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  17% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-file-headphone-cup-r {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  34% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  47% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  47.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  77% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  77.1% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-file-headphone-note-1 {
  0% { opacity: 0; transform: translate(6px, 9px) scale(.4); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translate(6px, 9px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15% { opacity: 1; transform: translate(9.4px, 6px); animation-timing-function: linear; }
  30% { opacity: 1; transform: translate(9.4px, 6px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  36%, 100% { opacity: 0; transform: translate(9.4px, 5px) scale(.4); }
}
@keyframes la-file-headphone-note-2 {
  0% { opacity: 0; transform: translate(11px, 9px) scale(.4); animation-timing-function: steps(1, end); }
  35% { opacity: 1; transform: translate(11px, 9px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45% { opacity: 1; transform: translate(9.2px, 6px); animation-timing-function: linear; }
  64% { opacity: 1; transform: translate(9.2px, 6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69% { opacity: 1; transform: translate(9.2px, 5.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  77% { opacity: 1; transform: translate(9.2px, 6px); animation-timing-function: linear; }
  86% { opacity: 1; transform: translate(9.2px, 6px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  92%, 100% { opacity: 0; transform: translate(9.2px, 5px) scale(.4); }
}
@media (prefers-reduced-motion: reduce) { .la-file-headphone .la-file-headphone__fx-cup-l, .la-file-headphone .la-file-headphone__fx-cup-r, .la-file-headphone .la-file-headphone__fx-note-1, .la-file-headphone .la-file-headphone__fx-note-2 { animation: none !important; } }
`

export function FileHeadphoneIcon({ size = 24, animate, className, ...props }: FileHeadphoneIconProps) {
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
      className={`la-file-headphone${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M4 6.835V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-.343" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 0 1-4 0v-1a2 2 0 0 1 4 0" />
      <path className="la-file-headphone__fx-cup-l" d="M2 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0z" fill="currentColor" />
      <path className="la-file-headphone__fx-cup-r" d="M10 19a2 2 0 0 1 4 0v1a2 2 0 0 1-4 0z" fill="currentColor" />
      <path className="la-file-headphone__fx-note-1" strokeWidth={1.7} d="M-2 1.4a.7.7 0 1 0 1.4 0a.7.7 0 1 0-1.4 0M-.6 1.4V-2.1c.2 1.3 2.2 1.2 2.2 2.8" />
      <path className="la-file-headphone__fx-note-2" strokeWidth={1.7} d="M-2.7 1.5a.6.6 0 1 0 1.2 0a.6.6 0 1 0-1.2 0M1.3 1a.6.6 0 1 0 1.2 0a.6.6 0 1 0-1.2 0M-1.5 1.5V-1.6l4-.5V1" />
    </svg>
  )
}

export default FileHeadphoneIcon
