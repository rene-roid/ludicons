import { useId, type SVGProps } from 'react'

export interface HandPlatterIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dinner is served: the cloche swings open on its right rim to show the pudding on the platter, is held open a
// moment, then claps shut and the waiter's hand gives under it. The pudding is masked by the inside of the lid.
const css = `
.la-hand-platter { overflow: visible; }
.la-hand-platter .la-hand-platter__lid, .la-hand-platter .la-hand-platter__mask-lid { transform-box: view-box; transform-origin: 19px 10px; }
.la-hand-platter .la-hand-platter__fx-pudding { opacity: 0; }
.la-hand-platter:hover .la-hand-platter__all, .la-hand-platter.la-on .la-hand-platter__all { animation: la-hand-platter-give 1.1s both; }
.la-hand-platter:hover .la-hand-platter__lid, .la-hand-platter.la-on .la-hand-platter__lid { animation: la-hand-platter-open 1.1s both; }
.la-hand-platter:hover .la-hand-platter__mask-lid, .la-hand-platter.la-on .la-hand-platter__mask-lid { animation: la-hand-platter-open 1.1s both; }
.la-hand-platter:hover .la-hand-platter__fx-pudding, .la-hand-platter.la-on .la-hand-platter__fx-pudding { animation: la-hand-platter-show 1.1s steps(1, end) both; }
@keyframes la-hand-platter-open {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  30%, 58% { transform: rotate(46deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70%, 100% { transform: none; }
}
@keyframes la-hand-platter-give {
  0%, 69% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74%, 80% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-hand-platter-show {
  0% { opacity: 0; }
  2% { opacity: 1; }
  69%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-hand-platter .la-hand-platter__all, .la-hand-platter .la-hand-platter__lid, .la-hand-platter .la-hand-platter__mask-lid, .la-hand-platter .la-hand-platter__fx-pudding { animation: none !important; } }
`

export function HandPlatterIcon({ size = 24, animate, className, ...props }: HandPlatterIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const insideId = `la-hand-platter-inside-${uid}`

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
      className={`la-hand-platter${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={insideId} maskUnits="userSpaceOnUse" x="-4" y="-6" width="32" height="32">
          <rect x="-4" y="-6" width="32" height="32" fill="white" stroke="none" />
          <path className="la-hand-platter__mask-lid" d="M5 10a7 7 0 0 1 14 0z" fill="black" stroke="black" />
        </mask>
      </defs>
      <g className="la-hand-platter__all">
        <g mask={`url(#${insideId})`}>
          <path className="la-hand-platter__fx-pudding" d="M7.4 9.6a3.6 3.6 0 0 1 7.2 0zM11 5.6v-.4" fill="currentColor" stroke="currentColor" strokeWidth={1.6} />
        </g>
        <g className="la-hand-platter__lid">
          <path d="M12 3V2" />
          <path d="M5 10a7 7 0 0 1 14 0" />
        </g>
        <path d="m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5" />
        <path d="M2 14h12a2 2 0 0 1 0 4h-2" />
        <path d="M4 10h16" />
        <path d="M5 14v6a1 1 0 0 1-1 1H2" />
      </g>
    </svg>
  )
}

export default HandPlatterIcon
