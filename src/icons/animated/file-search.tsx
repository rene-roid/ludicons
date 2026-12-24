import { useId, type SVGProps } from 'react'

export interface FileSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The detective: the magnifying glass comes up close, and there is the eye behind it, huge: it opens, reads the page from left to
// right, blinks, and the glass goes back.
// The fold makes way for it; the hole in the page behind the glass is a mask that rides with it.
const css = `
.la-file-search__lens { transform-box: view-box; transform-origin: 11.5px 14.5px; }
.la-file-search__fx-look-pupil { transform-box: view-box; transform-origin: 11.2px 12.2px; }
.la-file-search__fx-hole, .la-file-search__fx-look { opacity: 0; }
.la-file-search:hover .la-file-search__fold, .la-file-search.la-on .la-file-search__fold { animation: la-file-search-fold 1.25s both; }
.la-file-search:hover .la-file-search__lens, .la-file-search.la-on .la-file-search__lens { animation: la-file-search-fly 1.25s both; }
.la-file-search:hover .la-file-search__glass, .la-file-search.la-on .la-file-search__glass { animation: la-file-search-thin 1.25s both; }
.la-file-search:hover .la-file-search__fx-hole, .la-file-search.la-on .la-file-search__fx-hole { animation: la-file-search-thick 1.25s both; }
.la-file-search:hover .la-file-search__fx-look, .la-file-search.la-on .la-file-search__fx-look { animation: la-file-search-open 1.25s both; }
.la-file-search:hover .la-file-search__fx-look-pupil, .la-file-search.la-on .la-file-search__fx-look-pupil { animation: la-file-search-blink 1.25s both; }
@keyframes la-file-search-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  11% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-search-fly {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 76% { transform: translate(-0.3px, -2.3px) scale(2.2); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-file-search-thin {
  0% { stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 76% { stroke-width: 0.91; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97%, 100% { stroke-width: 2; }
}
@keyframes la-file-search-thick {
  0% { stroke-width: 2; opacity: 0; animation-timing-function: steps(1, end); }
  2% { stroke-width: 2; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 76% { stroke-width: 2; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  95% { stroke-width: 2; opacity: 1; animation-timing-function: steps(1, end); }
  95.1%, 100% { stroke-width: 2; opacity: 0; }
}
@keyframes la-file-search-open {
  0%, 19.9% { opacity: 0; transform: none; }
  20%, 27% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  35%, 42% { opacity: 1; transform: translateX(-1.9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  51%, 59% { opacity: 1; transform: translateX(1.9px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  66%, 77% { opacity: 1; transform: none; }
  77.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-search-blink {
  0%, 20% { transform: scale(1.1, .32); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27%, 64% { transform: none; animation-timing-function: ease-in-out; }
  67% { transform: scale(1.1, .32); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71%, 73% { transform: none; animation-timing-function: ease-in-out; }
  77%, 100% { transform: scale(1.1, .32); }
}
@media (prefers-reduced-motion: reduce) { .la-file-search .la-file-search__fold, .la-file-search .la-file-search__lens, .la-file-search .la-file-search__glass, .la-file-search .la-file-search__fx-hole, .la-file-search .la-file-search__fx-look, .la-file-search .la-file-search__fx-look-pupil { animation: none !important; } }
`

export function FileSearchIcon({ size = 24, animate, className, ...props }: FileSearchIconProps) {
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
      className={`la-file-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-search-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-file-search__lens" fill="#000" stroke="#000">
          <circle className="la-file-search__fx-hole" cx="11.5" cy="14.5" r="2.5" />
          <path className="la-file-search__fx-hole" d="M13.3 16.3 15 18" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-file-search-clear-${id})`}>
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path className="la-file-search__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <g className="la-file-search__fx-look">
        <g className="la-file-search__fx-look-pupil">
          <path className="la-file-search__fx-look-iris" d="M8.9 12.2a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M11.2 11.3a.8 .8 0 1 1 1.6 0a.8 .8 0 1 1-1.6 0" fill="currentColor" fillRule="evenodd" stroke="none" />
        </g>
      </g>
      <g className="la-file-search__lens">
        <g className="la-file-search__glass">
          <circle cx="11.5" cy="14.5" r="2.5" />
          <path d="M13.3 16.3 15 18" />
        </g>
      </g>
    </svg>
  )
}

export default FileSearchIcon
