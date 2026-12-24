import { type SVGProps, useId } from 'react'

export interface SquarePaddingVerticalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Personal space: the paddings are let go flat against the top and bottom walls and the content, a big soft block with two eyes,
// comes up and fills the whole box; then both drive back in and press it flat and wide, squinting, off the walls, and it ducks out again.
// Shared by square-padding-*: the block is a stand-in, its eyes are holes in a mask, and every edge keeps the same gap to its bar.
const css = `
.la-square-padding-vertical-playful .la-square-padding-vertical-playful__fx-body { opacity: 0; }
.la-square-padding-vertical-playful .la-square-padding-vertical-playful__squeeze { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-padding-vertical-playful .la-square-padding-vertical-playful__eye-l { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-padding-vertical-playful .la-square-padding-vertical-playful__eye-r { transform-box: view-box; transform-origin: 12px 12px; }
.la-square-padding-vertical-playful .la-square-padding-vertical-playful__lid { transform-box: fill-box; transform-origin: center; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__top, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__top { animation: la-square-padding-vertical-playful-top 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__bottom, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__bottom { animation: la-square-padding-vertical-playful-bottom 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__fx-body, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__fx-body { animation: la-square-padding-vertical-playful-show 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__rise, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__rise { animation: la-square-padding-vertical-playful-rise 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__squeeze, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__squeeze { animation: la-square-padding-vertical-playful-squeeze 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__eye-l, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__eye-l { animation: la-square-padding-vertical-playful-eye-l 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__eye-r, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__eye-r { animation: la-square-padding-vertical-playful-eye-r 1.2s both; }
.la-square-padding-vertical-playful:hover .la-square-padding-vertical-playful__lid, .la-square-padding-vertical-playful.la-on .la-square-padding-vertical-playful__lid { animation: la-square-padding-vertical-playful-blink 1.2s both; }
@keyframes la-square-padding-vertical-playful-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  7% { transform: translate(0px, -1.2px); animation-timing-function: steps(1, end); }
  8%, 42% { transform: translate(0px, -4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-bottom {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .5); }
  7% { transform: translate(0px, 1.2px); animation-timing-function: steps(1, end); }
  8%, 42% { transform: translate(0px, 4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-squeeze {
  0%, 42% { transform: translate(0px, 0px) scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 97% { transform: translate(0px, 0px) scale(1, 0.385); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-eye-l {
  0%, 42% { transform: translate(-2.6px, -2px) scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 97% { transform: translate(-2.6px, 0px) scale(1, 0.72); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-eye-r {
  0%, 42% { transform: translate(2.6px, -2px) scale(1, 1); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54%, 97% { transform: translate(2.6px, 0px) scale(1, 0.72); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-rise {
  0%, 9% { transform: translateY(14px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26%, 80% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .5); }
  93%, 97% { transform: translateY(7px); animation-timing-function: steps(1, end); }
  98%, 100% { transform: none; }
}
@keyframes la-square-padding-vertical-playful-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9% { opacity: 1; animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; }
}
@keyframes la-square-padding-vertical-playful-blink {
  0%, 30% { transform: none; animation-timing-function: steps(1, end); }
  31% { transform: scaleY(.15); animation-timing-function: steps(1, end); }
  36%, 51% { transform: none; animation-timing-function: steps(1, end); }
  52%, 62% { transform: scaleY(.3); animation-timing-function: steps(1, end); }
  63%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-square-padding-vertical-playful .la-square-padding-vertical-playful__top, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__bottom, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__fx-body, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__rise, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__squeeze, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__eye-l, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__eye-r, .la-square-padding-vertical-playful .la-square-padding-vertical-playful__lid { animation: none !important; } }
`

export function SquarePaddingVerticalPlayfulIcon({ size = 24, animate, className, ...props }: SquarePaddingVerticalPlayfulIconProps) {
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
      className={`la-square-padding-vertical-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-square-padding-vertical-playful-floor-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect className="la-square-padding-vertical-playful__bottom" x="0" y="-20" width="24" height="34.5" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-square-padding-vertical-playful-eyes-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="40">
          <rect width="24" height="40" fill="#fff" stroke="none" />
          <g className="la-square-padding-vertical-playful__eye-l">
            <rect className="la-square-padding-vertical-playful__lid" x="10.9" y="10.3" width="2.2" height="3.4" rx="1.1" fill="#000" stroke="none" />
          </g>
          <g className="la-square-padding-vertical-playful__eye-r">
            <rect className="la-square-padding-vertical-playful__lid" x="10.9" y="10.3" width="2.2" height="3.4" rx="1.1" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path className="la-square-padding-vertical-playful__top" d="M8 7h8" />
      <path className="la-square-padding-vertical-playful__bottom" d="M8 17h8" />
      <g mask={`url(#la-square-padding-vertical-playful-floor-${uid})`}>
        <g className="la-square-padding-vertical-playful__rise">
          <g mask={`url(#la-square-padding-vertical-playful-eyes-${uid})`}>
            <g className="la-square-padding-vertical-playful__squeeze">
              <rect className="la-square-padding-vertical-playful__fx-body" x="5.5" y="5.5" width="13" height="13" rx="2" fill="currentColor" stroke="none" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default SquarePaddingVerticalPlayfulIcon
