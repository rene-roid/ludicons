import { useId, type SVGProps } from 'react'

export interface DiscAlbumIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The sleeve is tipped and the record slides out of its side, then the sleeve is tipped back and it slips in again.
const css = `
.la-disc-album { overflow: visible; }
.la-disc-album .la-disc-album__tip { transform-box: view-box; transform-origin: 12px 12px; }
.la-disc-album .la-disc-album__fx-record { opacity: 0; }
.la-disc-album:hover .la-disc-album__tip, .la-disc-album.la-on .la-disc-album__tip { animation: la-disc-album-tip 1.15s both; }
.la-disc-album:hover .la-disc-album__fx-record, .la-disc-album.la-on .la-disc-album__fx-record { animation: la-disc-album-show 1.15s steps(1, end) both; }
.la-disc-album:hover .la-disc-album__slide, .la-disc-album.la-on .la-disc-album__slide { animation: la-disc-album-slide 1.15s both; }
@keyframes la-disc-album-tip {
  0% { transform: none; animation-timing-function: cubic-bezier(.45,0,.3,1); }
  20%, 55% { transform: rotate(9deg); animation-timing-function: cubic-bezier(.45,0,.3,1); }
  72%, 80% { transform: rotate(-7deg); animation-timing-function: ease-out; }
  100% { transform: none; }
}
@keyframes la-disc-album-show { 0%, 14% { opacity: 0; } 14.1%, 76% { opacity: 1; } 76.1%, 100% { opacity: 0; } }
@keyframes la-disc-album-slide {
  0%, 14% { transform: none; animation-timing-function: cubic-bezier(.15,.75,.3,1); }
  38%, 58% { transform: translateX(8px); animation-timing-function: cubic-bezier(.6,0,.9,.5); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-disc-album .la-disc-album__tip, .la-disc-album .la-disc-album__fx-record, .la-disc-album .la-disc-album__slide { animation: none !important; } }
`

export function DiscAlbumIcon({ size = 24, animate, className, ...props }: DiscAlbumIconProps) {
  const clip = `la-disc-album-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-disc-album${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-disc-album__tip">
        <defs>
          <clipPath id={clip}><path d="M22 -2h16v28h-16z" /></clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <g className="la-disc-album__slide">
            <circle className="la-disc-album__fx-record" cx="12" cy="12" r="8" />
          </g>
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="12" cy="12" r="5" />
        <path d="M12 12h.01" />
      </g>
    </svg>
  )
}

export default DiscAlbumIcon
