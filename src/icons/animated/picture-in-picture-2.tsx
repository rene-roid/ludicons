import { type SVGProps, useId } from 'react'

export interface PictureInPicture2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Popped out: the small window glides into the middle of the big screen, whose cut corner closes behind it, then goes back out to its
// corner, breaks the edge open again and fills up solid, playing on its own, before it opens up.
const css = `
.la-picture-in-picture-2 .la-picture-in-picture-2__fx-live, .la-picture-in-picture-2 .la-picture-in-picture-2__fx-corner { opacity: 0; }
.la-picture-in-picture-2 .la-picture-in-picture-2__hole { transform-box: view-box; transform-origin: 17px 16.5px; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__window, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__window { animation: la-picture-in-picture-2-window 1s both; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__fx-corner, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__fx-corner { animation: la-picture-in-picture-2-fx-corner 1s both; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__fx-live, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__fx-live { animation: la-picture-in-picture-2-fx-live 1s both; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__hole, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__hole { animation: la-picture-in-picture-2-hole 1s both; }
@keyframes la-picture-in-picture-2-window {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  33%, 47% { transform: translate(-5.5px, -5.5px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  72%, 100% { transform: none; }
}
@keyframes la-picture-in-picture-2-fx-corner {
  0% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34%, 48% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61% { opacity: 1; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  61.1%, 100% { opacity: 0; stroke-dasharray: 0.03 3; stroke-dashoffset: 0; }
}
@keyframes la-picture-in-picture-2-fx-live {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-picture-in-picture-2-hole {
  0% { transform: none; animation-timing-function: steps(1, end); }
  56% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71%, 76% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-picture-in-picture-2 .la-picture-in-picture-2__window, .la-picture-in-picture-2 .la-picture-in-picture-2__fx-corner, .la-picture-in-picture-2 .la-picture-in-picture-2__fx-live, .la-picture-in-picture-2 .la-picture-in-picture-2__hole { animation: none !important; } }
`

export function PictureInPicture2Icon({ size = 24, animate, className, ...props }: PictureInPicture2IconProps) {
  const id = `la-picture-in-picture-2-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-picture-in-picture-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <rect className="la-picture-in-picture-2__hole" width="10" height="7" x="12" y="13" rx="2" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" />
      <path className="la-picture-in-picture-2__fx-corner" pathLength={1} d="M21 9v7a2 2 0 0 1-2 2H8" />
      <g className="la-picture-in-picture-2__window">
        <g mask={`url(#${id}-ink)`}>
          <rect className="la-picture-in-picture-2__fx-live" width="10" height="7" x="12" y="13" rx="2" fill="currentColor" stroke="none" />
        </g>
        <rect width="10" height="7" x="12" y="13" rx="2" />
      </g>
    </svg>
  )
}

export default PictureInPicture2Icon
