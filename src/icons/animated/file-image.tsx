import { useId, type SVGProps } from 'react'

export interface FileImageIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A picture loading: it breaks up into pixels, small ones and then great big blocks, a square sun over a staircase of
// a mountain; then it comes in again, finer, and snaps into sharp focus in solid ink, which sinks away. The blocks
// sit on one grid of 4 and one of 2 units, clipped to the page.
const css = `
.la-file-image__fx-fine, .la-file-image__fx-coarse, .la-file-image__fx-hill { opacity: 0; }
.la-file-image:hover .la-file-image__sharp, .la-file-image.la-on .la-file-image__sharp { animation: la-file-image-sharp 1s both; }
.la-file-image:hover .la-file-image__fx-fine, .la-file-image.la-on .la-file-image__fx-fine { animation: la-file-image-fine 1s both; }
.la-file-image:hover .la-file-image__fx-coarse, .la-file-image.la-on .la-file-image__fx-coarse { animation: la-file-image-coarse 1s both; }
.la-file-image:hover .la-file-image__sun, .la-file-image.la-on .la-file-image__sun { animation: la-file-image-sharp 1s both, la-file-image-sun 1s both; }
.la-file-image:hover .la-file-image__fx-hill, .la-file-image.la-on .la-file-image__fx-hill { animation: la-file-image-hill 1s both; }
@keyframes la-file-image-sharp {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  54% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-image-fine {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  18% { opacity: 0; animation-timing-function: steps(1, end); }
  42% { opacity: 1; animation-timing-function: steps(1, end); }
  54% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-image-coarse {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  18% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-file-image-sun {
  0% { r: 2px; stroke-width: 2px; animation-timing-function: steps(1, end); }
  54%, 66% { r: 1.5px; stroke-width: 3px; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { r: 2px; stroke-width: 2px; }
}
@keyframes la-file-image-hill {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  54%, 66% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: translateY(8px); }
}
@media (prefers-reduced-motion: reduce) { .la-file-image .la-file-image__sharp, .la-file-image .la-file-image__sun, .la-file-image .la-file-image__fx-hill, .la-file-image .la-file-image__fx-fine, .la-file-image .la-file-image__fx-coarse { animation: none !important; } }
`

export function FileImageIcon({ size = 24, animate, className, ...props }: FileImageIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-image${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-image-page-${id}`}><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /></clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <circle className="la-file-image__sun" cx="10" cy="12" r="2" />
      <path className="la-file-image__sharp" d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" />
      <g clipPath={`url(#la-file-image-page-${id})`} fill="currentColor" stroke="none" shapeRendering="crispEdges">
        <path className="la-file-image__fx-fine" d="M9 9h2v2h2v2h-2v2H9v-2H7v-2h2zM9 22v-2h2v-2h2v-2h2v-2h4v2h1v6z" />
        <path className="la-file-image__fx-coarse" d="M7 10h4v4H7zM11 22v-4h4v-4h5v8z" />
      </g>
      <g clipPath={`url(#la-file-image-page-${id})`} fill="currentColor" stroke="none">
        <path className="la-file-image__fx-hill" d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22h11z" />
      </g>
    </svg>
  )
}

export default FileImageIcon
