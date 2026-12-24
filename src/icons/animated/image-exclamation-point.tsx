import { type SVGProps, useId } from 'react'

export interface ImageExclamationPointIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Something is wrong with this image: the exclamation mark is drawn up and struck down on its dot in bold, and the
// sun drops behind the mountain at the blow; the mark stands there bold for a beat, then slims down again while
// the sun comes back up.
const css = `
.la-image-exclamation-point:hover .la-image-exclamation-point__sun, .la-image-exclamation-point.la-on .la-image-exclamation-point__sun { animation: la-image-exclamation-point-sun 1.05s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__stem, .la-image-exclamation-point.la-on .la-image-exclamation-point__stem { animation: la-image-exclamation-point-weight 1.05s both, la-image-exclamation-point-strike 1.05s both; }
.la-image-exclamation-point:hover .la-image-exclamation-point__dot, .la-image-exclamation-point.la-on .la-image-exclamation-point__dot { animation: la-image-exclamation-point-dot-weight 1.05s both; }
@keyframes la-image-exclamation-point-sun {
  0%, 28.57% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  53.33% { transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  59.05% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  91.43%, 100% { transform: none; }
}
@keyframes la-image-exclamation-point-weight {
  0%, 21.9% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.43%, 59.05% { stroke-width: 3.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  85.71%, 100% { stroke-width: 2px; }
}
@keyframes la-image-exclamation-point-strike {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17.14%, 20.95% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: .9; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  28.57%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-image-exclamation-point-dot-weight {
  0%, 28.57% { stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  36.19%, 59.05% { stroke-width: 3.5px; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  85.71%, 100% { stroke-width: 2px; }
}
@media (prefers-reduced-motion: reduce) { .la-image-exclamation-point .la-image-exclamation-point__sun, .la-image-exclamation-point .la-image-exclamation-point__stem, .la-image-exclamation-point .la-image-exclamation-point__dot { animation: none !important; } }
`

export function ImageExclamationPointIcon({ size = 24, animate, className, ...props }: ImageExclamationPointIconProps) {
  const id = `la-image-exclamation-point-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-sky`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="#fff" stroke="none" />
          <path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21h15v-9z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M16.99 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" />
      <path d="M17.286 11.49a2 2 0 0 0-2.2.424L6 21" />
      <path className="la-image-exclamation-point__stem" pathLength={1} d="M20.99 13v4" />
      <path className="la-image-exclamation-point__dot" d="M20.99 21H21" />
      <g mask={`url(#${id}-sky)`}>
        <circle className="la-image-exclamation-point__sun" cx="9" cy="9" r="2" />
      </g>
    </svg>
  )
}

export default ImageExclamationPointIcon
