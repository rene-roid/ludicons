import type { SVGProps } from 'react'

export interface PictureInPicture2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Popped out: the small window glides into the middle of the big screen, whose cut corner snaps shut once it is through,
// plays there a beat, then shoots back out to the corner and breaks the screen's edge open again, lit up
// solid: playing on its own.
const css = `
.la-picture-in-picture-2 .la-picture-in-picture-2__fx-corner ,
.la-picture-in-picture-2 .la-picture-in-picture-2__fx-live { opacity: 0; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__window, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__window { animation: la-picture-in-picture-2-pop 1.05s both; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__fx-corner, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__fx-corner { animation: la-picture-in-picture-2-corner 1.05s steps(1, end) both; }
.la-picture-in-picture-2:hover .la-picture-in-picture-2__fx-live, .la-picture-in-picture-2.la-on .la-picture-in-picture-2__fx-live { animation: la-picture-in-picture-2-live 1.05s steps(1, end) both; }
@keyframes la-picture-in-picture-2-pop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  36%, 56% { transform: translate(-5.5px, -5.5px); animation-timing-function: cubic-bezier(.6, 0, .3, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-picture-in-picture-2-live {
  0% { opacity: 0; }
  69% { opacity: 1; }
  94%, 100% { opacity: 0; }
}
@keyframes la-picture-in-picture-2-corner {
  0% { opacity: 0; }
  25% { opacity: 1; }
  68%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-picture-in-picture-2 .la-picture-in-picture-2__window, .la-picture-in-picture-2 .la-picture-in-picture-2__fx-corner, .la-picture-in-picture-2 .la-picture-in-picture-2__fx-live { animation: none !important; } }
`

export function PictureInPicture2Icon({ size = 24, animate, className, ...props }: PictureInPicture2IconProps) {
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
      <path d="M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" />
      <path className="la-picture-in-picture-2__fx-corner" d="M21 9v7a2 2 0 0 1-2 2H8" />
      <g className="la-picture-in-picture-2__window">
        <rect className="la-picture-in-picture-2__fx-live" width="10" height="7" x="12" y="13" rx="2" fill="currentColor" stroke="none" />
        <rect width="10" height="7" x="12" y="13" rx="2" />
      </g>
    </svg>
  )
}

export default PictureInPicture2Icon
