import { type SVGProps } from 'react'

export interface AstroidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boomerang throwing star: it is cocked back, then flung out on one smooth looping flight, shrinking into the distance at the far end of the loop and spinning as it goes, and comes sailing home from the other side, drifting a little past its spot before it settles.
const css = `
.la-astroid__orbit { transform-box: view-box; transform-origin: 12px 8.4px; }
.la-astroid__spin, .la-astroid__size { transform-box: view-box; transform-origin: 12px 12px; }
.la-astroid:hover .la-astroid__orbit, .la-astroid.la-on .la-astroid__orbit { animation: la-astroid-orbit 1.3s both; }
.la-astroid:hover .la-astroid__spin, .la-astroid.la-on .la-astroid__spin { animation: la-astroid-spin 1.3s both; }
.la-astroid:hover .la-astroid__size, .la-astroid.la-on .la-astroid__size { animation: la-astroid-size 1.3s both; }
@keyframes la-astroid-orbit {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: rotate(-16deg); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  72% { transform: rotate(372deg); animation-timing-function: ease-in-out; }
  84% { transform: rotate(357deg); animation-timing-function: ease-in-out; }
  94% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-astroid-spin {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  72%, 94% { transform: rotate(-90deg); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-astroid-size {
  0% { transform: none; animation-timing-function: ease-in-out; }
  12% { transform: scale(.94); animation-timing-function: ease-in-out; }
  42% { transform: scale(.4); animation-timing-function: ease-in-out; }
  68% { transform: scale(1.04); animation-timing-function: ease-in-out; }
  82% { transform: scale(.985); animation-timing-function: ease-in-out; }
  92%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-astroid .la-astroid__orbit, .la-astroid .la-astroid__spin, .la-astroid .la-astroid__size { animation: none !important; } }
`

export function AstroidIcon({ size = 24, animate, className, ...props }: AstroidIconProps) {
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
      className={`la-astroid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-astroid__orbit">
        <g className="la-astroid__spin">
          <path className="la-astroid__size" d="M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203" />
        </g>
      </g>
    </svg>
  )
}

export default AstroidIcon
