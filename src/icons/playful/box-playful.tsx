import { type SVGProps, useId } from 'react'

export interface BoxPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A box with nothing in it does not stay empty for long: it gives a bump, and a black cat pops up out of the top,
// looks one way, then the other, blinks at you and drops back in with a thud. The cat is clipped to the open top,
// so it sits behind the front edges.
const css = `
.la-box-playful { overflow: visible; }
.la-box-playful .la-box-playful__fx-cat { opacity: 0; }
.la-box-playful .la-box-playful__eyes { transform-box: fill-box; transform-origin: center; }
.la-box-playful:hover .la-box-playful__dip, .la-box-playful.la-on .la-box-playful__dip { animation: la-box-playful-dip 1.25s both; }
.la-box-playful:hover .la-box-playful__fx-cat, .la-box-playful.la-on .la-box-playful__fx-cat { animation: la-box-playful-cat 1.25s both; }
.la-box-playful:hover .la-box-playful__look, .la-box-playful.la-on .la-box-playful__look { animation: la-box-playful-look 1.25s both; }
.la-box-playful:hover .la-box-playful__eyes, .la-box-playful.la-on .la-box-playful__eyes { animation: la-box-playful-eyes 1.25s both; }
@keyframes la-box-playful-dip {
  0%, 3.2% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.8% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  18.4%, 84% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  87.6% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  99.2%, 100% { transform: none; }
}
@keyframes la-box-playful-cat {
  0% { opacity: 0; transform: translateY(19px); animation-timing-function: steps(1, end); }
  10.4% { opacity: 1; transform: translateY(19px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.8%, 74.4% { opacity: 1; transform: translateY(-1.4px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: translateY(19px); animation-timing-function: steps(1, end); }
  84.4%, 100% { opacity: 0; transform: translateY(19px); }
}
@keyframes la-box-playful-look {
  0%, 26.4% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32%, 43.2% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.4%, 62.4% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  67.2%, 100% { transform: none; }
}
@keyframes la-box-playful-eyes {
  0%, 68% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.4%, 72.8% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  75.2%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-box-playful .la-box-playful__dip, .la-box-playful .la-box-playful__fx-cat, .la-box-playful .la-box-playful__look, .la-box-playful .la-box-playful__eyes { animation: none !important; } }
`

export function BoxPlayfulIcon({ size = 24, animate, className, ...props }: BoxPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const openId = `la-box-playful-open-${uid}`
  const stareId = `la-box-playful-stare-${uid}`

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
      className={`la-box-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={openId}>
          <path d="M-4-16h32V2.8L12 12-4 2.8z" />
        </clipPath>
        <mask id={stareId} maskUnits="userSpaceOnUse" x="0" y="-8" width="24" height="30">
          <path fill="#fff" stroke="none" d="M0-8h24v30H0z" />
          <g className="la-box-playful__look" fill="#000" stroke="none">
            <ellipse className="la-box-playful__eyes" cx="9.2" cy=".5" rx="1.4" ry="1.7" />
            <ellipse className="la-box-playful__eyes" cx="14.8" cy=".5" rx="1.4" ry="1.7" />
          </g>
        </mask>
      </defs>
      <g className="la-box-playful__dip">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <g clipPath={`url(#${openId})`}>
          <g className="la-box-playful__fx-cat">
            <path className="la-box-playful__fx-cat-fur" mask={`url(#${stareId})`} fill="currentColor" stroke="none" d="M6.4-3.7c.2-1.2 1.4-1.4 2.2-.7L10.8-2.5h2.4l2.2-1.9c.8-.7 2-.5 2.2.7.5 2 .7 3.7.7 5.4 0 2.6-.9 4.5-2.3 5.6V18H8V7.3C6.6 6.2 5.7 4.3 5.7 1.7c0-1.7.2-3.4.7-5.4z" />
          </g>
        </g>
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </g>
    </svg>
  )
}

export default BoxPlayfulIcon
