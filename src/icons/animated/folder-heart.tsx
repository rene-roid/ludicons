import { type SVGProps, useId } from 'react'

export interface FolderHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A favourite: the heart closes up solid from its outline, beats twice, and opens up again.
const css = `
.la-folder-heart .la-folder-heart__heart { transform-box: view-box; transform-origin: 18.2px 19.4px; }
.la-folder-heart .la-folder-heart__hollow { transform-box: view-box; transform-origin: 18px 18.3px; }
.la-folder-heart .la-folder-heart__fx-ink { opacity: 0; }
.la-folder-heart:hover .la-folder-heart__heart, .la-folder-heart.la-on .la-folder-heart__heart { animation: la-folder-heart-heart 1.05s both; }
.la-folder-heart:hover .la-folder-heart__hollow, .la-folder-heart.la-on .la-folder-heart__hollow { animation: la-folder-heart-hollow 1.05s both; }
.la-folder-heart:hover .la-folder-heart__fx-ink, .la-folder-heart.la-on .la-folder-heart__fx-ink { animation: la-folder-heart-ink 1.05s both; }
@keyframes la-folder-heart-heart {
  0%, 23.81% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.33% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.76% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  54.29% { transform: scale(1.13); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.38%, 100% { transform: none; }
}
@keyframes la-folder-heart-hollow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  22.86%, 62.86% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29%, 100% { transform: none; }
}
@keyframes la-folder-heart-ink {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  94.76%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-heart .la-folder-heart__heart, .la-folder-heart .la-folder-heart__hollow, .la-folder-heart .la-folder-heart__fx-ink { animation: none !important; } }
`

export function FolderHeartIcon({ size = 24, animate, className, ...props }: FolderHeartIconProps) {
  const id = `la-folder-heart-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-folder-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-folder-heart__hollow" fill="#000" stroke="none" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <path d="M10.638 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.417" />
      <g className="la-folder-heart__heart">
        <path d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        <g mask={`url(#${id}-ink)`}>
          <path className="la-folder-heart__fx-ink" fill="currentColor" stroke="none" d="M14.62 18.8A2.25 2.25 0 1 1 18 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
        </g>
      </g>
    </svg>
  )
}

export default FolderHeartIcon
