import { useId, type SVGProps } from 'react'

export interface FolderOpenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// What is inside: a page with a line of text comes up out of the open folder, stays long enough to be read, and slides back in
// behind the front. A mask that rides with the page hides the back of the folder behind it.
const css = `
.la-folder-open__fx-page, .la-folder-open__fx-cut { opacity: 0; }
.la-folder-open:hover .la-folder-open__fx-page, .la-folder-open.la-on .la-folder-open__fx-page, .la-folder-open:hover .la-folder-open__fx-cut, .la-folder-open.la-on .la-folder-open__fx-cut { animation: la-folder-open-page .85s both; }
@keyframes la-folder-open-page {
  0% { opacity: 1; transform: translateY(10px); animation-timing-function: cubic-bezier(.2, .8, .2, 1); }
  35.29%, 65.88% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .7, .8); }
  94.12% { opacity: 1; transform: translateY(10px); animation-timing-function: steps(1, end); }
  94.24%, 100% { opacity: 0; transform: translateY(10px); }
}
@media (prefers-reduced-motion: reduce) { .la-folder-open .la-folder-open__fx-page, .la-folder-open .la-folder-open__fx-cut { animation: none !important; } }
`

export function FolderOpenIcon({ size = 24, animate, className, ...props }: FolderOpenIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-folder-open${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-folder-open-above-${uid}`}>
          <path d="M0 0h24v9H0z" />
        </clipPath>
        <mask id={`la-folder-open-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#la-folder-open-above-${uid})`}>
            <path className="la-folder-open__fx-cut" fill="#000" stroke="none" d="M10 2h8v10h-8z" />
          </g>
        </mask>
      </defs>
      <g clipPath={`url(#la-folder-open-above-${uid})`}>
        <path className="la-folder-open__fx-page" d="M10 12V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v9M13 6h2" />
      </g>
      <g mask={`url(#la-folder-open-behind-${uid})`}>
        <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
      </g>
    </svg>
  )
}

export default FolderOpenIcon
