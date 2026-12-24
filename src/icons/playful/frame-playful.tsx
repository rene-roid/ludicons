import { type SVGProps, useId } from 'react'

export interface FramePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A masterpiece: the four slats open up, a lady with long dark hair and a famous little smile rises into the picture,
// and the frame closes round her; she hangs there very still, and then she winks at you, before she slips down out of
// the picture and it is an empty frame again.
const css = `
.la-frame-playful .la-frame-playful__lo { --s: -1; }
.la-frame-playful .la-frame-playful__hi { --s: 1; }
.la-frame-playful .la-frame-playful__fx-lady { opacity: 0; }
.la-frame-playful .la-frame-playful__fx-lady-eye { transform-box: view-box; transform-origin: 13.3px 10.9px; }
.la-frame-playful:hover .la-frame-playful__h, .la-frame-playful.la-on .la-frame-playful__h { animation: la-frame-playful-h 1.4s both; }
.la-frame-playful:hover .la-frame-playful__v, .la-frame-playful.la-on .la-frame-playful__v { animation: la-frame-playful-v 1.4s both; }
.la-frame-playful:hover .la-frame-playful__fx-lady, .la-frame-playful.la-on .la-frame-playful__fx-lady { animation: la-frame-playful-lady 1.4s both; }
.la-frame-playful:hover .la-frame-playful__fx-lady-eye, .la-frame-playful.la-on .la-frame-playful__fx-lady-eye { animation: la-frame-playful-wink 1.4s both; }
@keyframes la-frame-playful-h {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.71% { transform: translateY(calc(var(--s) * 2.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57%, 30.71% { transform: translateY(calc(var(--s) * 2.6px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.71%, 77.14% { transform: translateY(calc(var(--s) * 1.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.14%, 100% { transform: none; }
}
@keyframes la-frame-playful-v {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  10.71% { transform: translateX(calc(var(--s) * 2.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28.57%, 30.71% { transform: translateX(calc(var(--s) * 2.6px)); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  35.71%, 77.14% { transform: translateX(calc(var(--s) * 1.6px)); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.14%, 100% { transform: none; }
}
@keyframes la-frame-playful-lady {
  0% { opacity: 0; transform: translateY(14px); animation-timing-function: steps(1, end); }
  9.29% { opacity: 1; transform: translateY(14px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  27.14%, 71.43% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85% { opacity: 1; transform: translateY(14px); animation-timing-function: steps(1, end); }
  85.07%, 100% { opacity: 0; transform: translateY(14px); }
}
@keyframes la-frame-playful-wink {
  0%, 48.57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.14%, 60.71% { transform: scale(1.5, .4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-frame-playful .la-frame-playful__h, .la-frame-playful .la-frame-playful__v, .la-frame-playful .la-frame-playful__fx-lady, .la-frame-playful .la-frame-playful__fx-lady-eye { animation: none !important; } }
`

export function FramePlayfulIcon({ size = 24, animate, className, ...props }: FramePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const canvasId = `la-frame-playful-canvas-${uid}`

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
      className={`la-frame-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={canvasId}>
          <rect x="4.500" y="4.500" width="15" height="15.700" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${canvasId})`}>
        <g className="la-frame-playful__fx-lady" fill="currentColor" stroke="none">
          <path className="la-frame-playful__fx-lady-hair" fillRule="evenodd" d="M12 6.2c2.9 0 4.5 2 4.6 4.7.1 1.7.3 3 1 4.3 1.2.8 1.9 2.2 1.9 4.3v.8h-15v-.8c0-2.1.7-3.5 1.9-4.3.7-1.3.9-2.6 1-4.3.1-2.7 1.7-4.7 4.6-4.7zm0 1.2c-1.5.9-2.9 1.7-2.9 3.7s1.2 3.5 2.9 3.5 2.9-1.5 2.9-3.5-1.4-2.8-2.9-3.7zM9 15.9c.2 1.5 1.3 2.4 3 2.4s2.8-.9 3-2.4c-1.8.8-4.2.8-6 0z" />
          <circle className="la-frame-playful__fx-lady-left" cx="10.7" cy="10.9" r=".65" />
          <circle className="la-frame-playful__fx-lady-eye" cx="13.3" cy="10.9" r=".65" />
          <path className="la-frame-playful__fx-lady-smile" d="M11.1 12.9q.9.6 1.9-.1" fill="none" stroke="currentColor" strokeWidth={.8} />
        </g>
      </g>
      <line className="la-frame-playful__h la-frame-playful__lo" x1="22" x2="2" y1="6" y2="6" />
      <line className="la-frame-playful__h la-frame-playful__hi" x1="22" x2="2" y1="18" y2="18" />
      <line className="la-frame-playful__v la-frame-playful__lo" x1="6" x2="6" y1="2" y2="22" />
      <line className="la-frame-playful__v la-frame-playful__hi" x1="18" x2="18" y1="2" y2="22" />
    </svg>
  )
}

export default FramePlayfulIcon
