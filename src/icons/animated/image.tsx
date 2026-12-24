import { type SVGProps, useId } from 'react'

export interface ImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new picture: the sun goes down behind the mountain, which stands still, and comes up over it again into its
// place in the sky, like image-sparkles.
const css = `
.la-image:hover .la-image__sun, .la-image.la-on .la-image__sun { animation: la-image-sun 1.05s both; }
@keyframes la-image-sun {
  0%, 2.86% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  34.29% { transform: translate(6px, 8.5px); animation-timing-function: steps(1, end); }
  40.95% { transform: translate(3.5px, 10px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-image .la-image__sun { animation: none !important; } }
`

export function ImageIcon({ size = 24, animate, className, ...props }: ImageIconProps) {
  const id = `la-image-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-sky`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="21" fill="#fff" stroke="none" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21h15z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
      <g mask={`url(#${id}-sky)`}>
        <circle className="la-image__sun" cx="9" cy="9" r="2" />
      </g>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
  )
}

export default ImageIcon
