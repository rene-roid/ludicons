import { useId, type SVGProps } from 'react'

export interface FilesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Select files: the mouse pointer glides in and clicks the front page, which turns solid, then clicks the one behind it, which turns
// solid too, both of them picked; it glides off, and the selection is dropped.
// The pointer comes from outside the frame, so the icon lets it show; a mask riding with it keeps the pages clear of it.
const css = `
.la-files { overflow: visible; }
.la-files__fx-cursor { transform-box: view-box; transform-origin: 0 0; }
.la-files__fx-front, .la-files__fx-back, .la-files__fx-cursor { opacity: 0; }
.la-files:hover .la-files__front, .la-files.la-on .la-files__front { animation: la-files-front-gone 1.25s both; }
.la-files:hover .la-files__fx-front, .la-files.la-on .la-files__fx-front { animation: la-files-front 1.25s both; }
.la-files:hover .la-files__fx-back, .la-files.la-on .la-files__fx-back { animation: la-files-back 1.25s both; }
.la-files:hover .la-files__fx-cursor, .la-files.la-on .la-files__fx-cursor { animation: la-files-fly 1.25s both, la-files-show 1.25s both; }
@keyframes la-files-fly {
  0% { transform: translate(27px, 17px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  18% { transform: translate(14.2px, 9.4px); animation-timing-function: ease-in-out; }
  21% { transform: translate(14.2px, 9.4px) scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 29% { transform: translate(14.2px, 9.4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  43% { transform: translate(4.6px, 11.6px); animation-timing-function: ease-in-out; }
  46% { transform: translate(4.6px, 11.6px) scale(.82); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 55% { transform: translate(4.6px, 11.6px); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72%, 100% { transform: translate(27px, 25px); }
}
@keyframes la-files-show {
  0%, 0.5% { opacity: 0; }
  0.6%, 72% { opacity: 1; }
  72.1%, 100% { opacity: 0; }
}
@keyframes la-files-front {
  0%, 20.5% { opacity: 0; animation-timing-function: steps(1, end); }
  20.6%, 76% { opacity: 1; animation-timing-function: linear; }
  86%, 100% { opacity: 0; }
}
@keyframes la-files-back {
  0%, 45.5% { opacity: 0; animation-timing-function: steps(1, end); }
  45.6%, 76% { opacity: 1; animation-timing-function: linear; }
  86%, 100% { opacity: 0; }
}
@keyframes la-files-front-gone {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  20.6% { opacity: 0; animation-timing-function: steps(1, end); }
  76% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-files .la-files__front, .la-files .la-files__fx-front, .la-files .la-files__fx-back, .la-files .la-files__fx-cursor { animation: none !important; } }
`

export function FilesIcon({ size = 24, animate, className, ...props }: FilesIconProps) {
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
      className={`la-files${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-files-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect x="-10" y="-10" width="60" height="60" fill="#fff" stroke="none" />
          <path className="la-files__fx-cursor" d="M0 0v10.2l2.6-2.4 1.9 4.2 2.4-1.1-1.9-4.1h3.6z" fill="#000" stroke="#000" strokeWidth={3} />
        </mask>
        <mask id={`la-files-fold-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M15 2v5a1 1 0 0 0 1 1h5" stroke="#000" />
        </mask>
        <mask id={`la-files-behind-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 2z" fill="#000" stroke="#000" strokeWidth={5.6} />
        </mask>
      </defs>
      <g mask={`url(#la-files-clear-${id})`}>
        <path className="la-files__front" d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />
        <path className="la-files__front" d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />
        <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />
        <g mask={`url(#la-files-fold-${id})`}>
          <path className="la-files__fx-front" d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 2z" fill="currentColor" />
        </g>
        <g mask={`url(#la-files-behind-${id})`}>
          <path className="la-files__fx-back" d="M5 7h10v15H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" fill="currentColor" stroke="none" />
        </g>
      </g>
      <path className="la-files__fx-cursor" d="M0 0v10.2l2.6-2.4 1.9 4.2 2.4-1.1-1.9-4.1h3.6z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default FilesIcon
