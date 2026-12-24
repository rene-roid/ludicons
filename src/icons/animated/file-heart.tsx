import { useId, type SVGProps } from 'react'

export interface FileHeartIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Saved: the heart is pressed like a button, springs up filled solid and beats once more, and the ink opens up from
// its middle until only the outline is left.
const css = `
.la-file-heart__heart, .la-file-heart__fx-ink, .la-file-heart__hole { transform-box: view-box; transform-origin: 7px 18px; }
.la-file-heart__fx-ink, .la-file-heart__hole { transform: scale(0); }
.la-file-heart:hover .la-file-heart__heart, .la-file-heart.la-on .la-file-heart__heart { animation: la-file-heart-heart .9s both; }
.la-file-heart:hover .la-file-heart__fx-ink, .la-file-heart.la-on .la-file-heart__fx-ink { animation: la-file-heart-ink .9s both; }
.la-file-heart:hover .la-file-heart__hole, .la-file-heart.la-on .la-file-heart__hole { animation: la-file-heart-hole .9s both; }
@keyframes la-file-heart-heart {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15.56%, 18.89% { transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33.33% { transform: scale(1.16); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45.56% { transform: scale(.92); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.78%, 66.67% { transform: scale(1.16); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.44%, 100% { transform: none; }
}
@keyframes la-file-heart-ink {
  0%, 17.78% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.22% { transform: none; animation-timing-function: steps(1, end); }
  94.44%, 100% { transform: scale(0); }
}
@keyframes la-file-heart-hole {
  0%, 66.67% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-heart .la-file-heart__heart, .la-file-heart .la-file-heart__fx-ink, .la-file-heart .la-file-heart__hole { animation: none !important; } }
`

export function FileHeartIcon({ size = 24, animate, className, ...props }: FileHeartIconProps) {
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
      className={`la-file-heart${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-heart-ink-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-file-heart__hole" fill="#000" stroke="none" d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
        </mask>
      </defs>
      <path d="M13 22h5a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v7" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g className="la-file-heart__heart">
        <path d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
        <g mask={`url(#la-file-heart-ink-${uid})`}>
          <path className="la-file-heart__fx-ink" fill="currentColor" stroke="none" d="M3.62 18.8A2.25 2.25 0 1 1 7 15.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a1 1 0 0 1-1.507 0z" />
        </g>
      </g>
    </svg>
  )
}

export default FileHeartIcon
