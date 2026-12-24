import type { SVGProps } from 'react'

export interface MaximizeIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Full screen: a little video starts in the middle, the corners tense up round it, and it blows up until it fills
// them to the edges, one big solid screen with its play sign; it plays for a beat, then drops back and the corners
// are free again.
const css = `
.la-maximize .la-maximize__fx-video { opacity: 0; }
.la-maximize .la-maximize__fx-video { transform-box: view-box; transform-origin: 12px 12px; }
.la-maximize:hover .la-maximize__nw, .la-maximize.la-on .la-maximize__nw { animation: la-maximize-nw 1.1s both; }
.la-maximize:hover .la-maximize__ne, .la-maximize.la-on .la-maximize__ne { animation: la-maximize-ne 1.1s both; }
.la-maximize:hover .la-maximize__sw, .la-maximize.la-on .la-maximize__sw { animation: la-maximize-sw 1.1s both; }
.la-maximize:hover .la-maximize__se, .la-maximize.la-on .la-maximize__se { animation: la-maximize-se 1.1s both; }
.la-maximize:hover .la-maximize__fx-video, .la-maximize.la-on .la-maximize__fx-video { animation: la-maximize-video 1.1s both; }
@keyframes la-maximize-nw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17.27%, 27.27% { transform: translate(1.5px, 1.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.73%, 69.09% { transform: translate(-1px, -1px); animation-timing-function: ease-in-out; }
  81.82%, 100% { transform: none; }
}
@keyframes la-maximize-ne {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17.27%, 27.27% { transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.73%, 69.09% { transform: translate(1px, -1px); animation-timing-function: ease-in-out; }
  81.82%, 100% { transform: none; }
}
@keyframes la-maximize-sw {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17.27%, 27.27% { transform: translate(1.5px, -1.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.73%, 69.09% { transform: translate(-1px, 1px); animation-timing-function: ease-in-out; }
  81.82%, 100% { transform: none; }
}
@keyframes la-maximize-se {
  0% { transform: none; animation-timing-function: ease-in-out; }
  17.27%, 27.27% { transform: translate(-1.5px, -1.5px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.73%, 69.09% { transform: translate(1px, 1px); animation-timing-function: ease-in-out; }
  81.82%, 100% { transform: none; }
}
@keyframes la-maximize-video {
  0% { opacity: 0; transform: scale(.1); animation-timing-function: steps(1, end); }
  1.82% { opacity: 1; transform: scale(.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15.45% { opacity: 1; transform: scale(.38); animation-timing-function: linear; }
  27.27% { opacity: 1; transform: scale(.36); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  42.73%, 69.09% { opacity: 1; transform: scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .7, .4); }
  89.09% { opacity: 1; transform: scale(.08); animation-timing-function: steps(1, end); }
  89.18%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-maximize .la-maximize__nw, .la-maximize .la-maximize__ne, .la-maximize .la-maximize__sw, .la-maximize .la-maximize__se, .la-maximize .la-maximize__fx-video { animation: none !important; } }
`

export function MaximizeIcon({ size = 24, animate, className, ...props }: MaximizeIconProps) {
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
      className={`la-maximize${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-maximize__nw" d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path className="la-maximize__ne" d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path className="la-maximize__sw" d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path className="la-maximize__se" d="M16 21h3a2 2 0 0 0 2-2v-3" />
      <path className="la-maximize__fx-video" fill="currentColor" stroke="none" fillRule="evenodd" d="M4.5 2h15A2.5 2.5 0 0 1 22 4.500v15a2.5 2.5 0 0 1-2.5 2.500h-15A2.5 2.5 0 0 1 2 19.500v-15A2.5 2.5 0 0 1 4.5 2zM9.3 7.700v8.600a.7.7 0 0 0 1.1.6l6.5-4.300a.7.7 0 0 0 0-1.200l-6.5-4.300a.7.7 0 0 0-1.1.6z" />
    </svg>
  )
}

export default MaximizeIcon
