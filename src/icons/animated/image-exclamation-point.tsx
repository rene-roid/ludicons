import { useId, type SVGProps } from 'react'

export interface ImageExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something is wrong with this picture: the exclamation mark beside it crouches down onto its foot, springs up to
// attention and stamps, knocking its dot down and jolting the picture a pixel, which knocks the sun out of the sky:
// it drops straight down behind the slope and out of the picture. The mark stands easy and the sun comes back up.
const css = `
.la-image-exclamation-point .la-image-exclamation-point__stem { transform-box: view-box; transform-origin: 20.99px 17px; }
.la-image-exclamation-point:hover .la-image-exclamation-point__stem, .la-image-exclamation-point.la-on .la-image-exclamation-point__stem { animation: la-image-exclamation-point-alert 1.2s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__dot, .la-image-exclamation-point.la-on .la-image-exclamation-point__dot { animation: la-image-exclamation-point-knock 1.2s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__picture, .la-image-exclamation-point.la-on .la-image-exclamation-point__picture { animation: la-image-exclamation-point-dip 1.2s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__sun, .la-image-exclamation-point.la-on .la-image-exclamation-point__sun { animation: la-image-exclamation-point-drop 1.2s both; }
@keyframes la-image-exclamation-point-alert {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22% { transform: scaleY(.42); animation-timing-function: linear; }
  25% { transform: scaleY(.42); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31% { transform: scaleY(1.15); animation-timing-function: linear; }
  36% { transform: scaleY(1.15); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translate(0px, .8px) scaleY(.75); animation-timing-function: linear; }
  45% { transform: translate(0px, .8px) scaleY(.75); animation-timing-function: cubic-bezier(.3, .6, .3, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-knock {
  0% { transform: none; animation-timing-function: linear; }
  40% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44% { transform: translate(0px, 1.4px); animation-timing-function: linear; }
  47% { transform: translate(0px, 1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: translate(0px, 1px); animation-timing-function: linear; }
  47% { transform: translate(0px, 1px); animation-timing-function: ease-out; }
  57%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-drop {
  0% { transform: none; animation-timing-function: linear; }
  40% { transform: none; animation-timing-function: cubic-bezier(.4, 0, 1, .7); }
  61% { transform: translate(3px, 15.4px); animation-timing-function: steps(1, end); }
  64% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image-exclamation-point .la-image-exclamation-point__stem, .la-image-exclamation-point .la-image-exclamation-point__dot, .la-image-exclamation-point .la-image-exclamation-point__picture, .la-image-exclamation-point .la-image-exclamation-point__sun { animation: none !important; } }
`

export function ImageExclamationPointIcon({ size = 24, animate, className, ...props }: ImageExclamationPointIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const skyId = `la-image-exclamation-point-sky-${uid}`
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
      className={`la-image-exclamation-point${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        {/* the sun is out of sight behind the mountain and below the bottom of the picture */}
        <mask id={skyId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="white" stroke="none" />
          <path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21h15V11.49z" fill="black" stroke="none" />
        </mask>
      </defs>
      <g className="la-image-exclamation-point__picture">
        <path d="M16.99 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
        <g mask={`url(#${skyId})`}>
          <circle className="la-image-exclamation-point__sun" cx="9" cy="9" r="2" />
        </g>
        <path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21" />
      </g>
      <path className="la-image-exclamation-point__stem" d="M20.99 13v4" />
      <path className="la-image-exclamation-point__dot" d="M20.99 21H21" />
    </svg>
  )
}

export default ImageExclamationPointIcon
