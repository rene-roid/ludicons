import { type SVGProps, useId } from 'react'

export interface WallpaperIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A new wallpaper: a dark version of the picture is rolled down over the screen, stays for a beat and rolls on out at
// the bottom. Dark lines are cut away exactly where the dark sheet lies.
const css = `
.la-wallpaper .la-wallpaper__fx-sheet { opacity: 0; }
.la-wallpaper:hover .la-wallpaper__sheet, .la-wallpaper.la-on .la-wallpaper__sheet { animation: la-wallpaper-sheet 0.95s both; }
.la-wallpaper:hover .la-wallpaper__fx-sheet, .la-wallpaper.la-on .la-wallpaper__fx-sheet { animation: la-wallpaper-fx-sheet 0.95s both; }
@keyframes la-wallpaper-sheet {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54.74% { transform: translateY(15px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 99.89% { transform: translateY(30px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-wallpaper-fx-sheet {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40%, 54.74% { opacity: 1; transform: translateY(15px); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94.74%, 99.89% { opacity: 1; transform: translateY(30px); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-wallpaper .la-wallpaper__sheet, .la-wallpaper .la-wallpaper__fx-sheet { animation: none !important; } }
`

export function WallpaperIcon({ size = 24, animate, className, ...props }: WallpaperIconProps) {
  const id = `la-wallpaper-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-wallpaper${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-screen`}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
        </clipPath>
        <mask id={`${id}-day`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <path className="la-wallpaper__sheet" fill="#000" stroke="none" d="M1-12.5h22v15H1z" />
        </mask>
        <mask id={`${id}-night`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <rect x="-12" y="-12" width="48" height="48" fill="#fff" stroke="none" />
          <circle cx="8" cy="9" r="2" fill="#000" stroke="#000" strokeWidth={1.4} />
          <path stroke="#000" d="m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15" />
        </mask>
      </defs>
      <path d="M12 17v4" />
      <path d="M8 21h8" />
      <g mask={`url(#${id}-day)`}>
        <path d="m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15" />
        <circle cx="8" cy="9" r="2" />
      </g>
      <g clipPath={`url(#${id}-screen)`}>
        <g mask={`url(#${id}-night)`}>
          <path className="la-wallpaper__fx-sheet" fill="currentColor" stroke="none" d="M1-12.5h22v15H1z" />
        </g>
      </g>
      <rect x="2" y="3" width="20" height="14" rx="2" />
    </svg>
  )
}

export default WallpaperIcon
