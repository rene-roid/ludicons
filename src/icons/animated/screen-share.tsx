import { type SVGProps } from 'react'

export interface ScreenShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Shared: the arrow is drawn back into the middle of the screen, shoots out through the open corner a little past
// its place, and glides home.
const css = `
.la-screen-share:hover .la-screen-share__arrow, .la-screen-share.la-on .la-screen-share__arrow { animation: la-screen-share-arrow 0.9s both; }
@keyframes la-screen-share-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.89%, 33.33% { transform: translate(-6px, 6px); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  54.44%, 58.89% { transform: translate(.8px, -.8px); animation-timing-function: cubic-bezier(.35, 0, .2, 1); }
  95.56%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-screen-share .la-screen-share__arrow { animation: none !important; } }
`

export function ScreenShareIcon({ size = 24, animate, className, ...props }: ScreenShareIconProps) {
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
      className={`la-screen-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
      <g className="la-screen-share__arrow">
        <path d="m17 8 5-5" />
        <path d="M17 3h5v5" />
      </g>
    </svg>
  )
}

export default ScreenShareIcon
