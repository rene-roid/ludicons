import { useId, type SVGProps } from 'react'

export interface FolderSearch2IconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Rummaging: the folder opens, the magnifying glass hops out and dives in head first, and pages are flung out over its shoulder one after another until the folder claps shut with the glass in its place.
const css = `
.la-folder-search-2 { overflow: visible; }
.la-folder-search-2__fx-flap { transform-box: view-box; transform-origin: 12px 20px; }
.la-folder-search-2__fx-flap, .la-folder-search-2__fx-back, .la-folder-search-2__fx-inside { opacity: 0; }
.la-folder-search-2__fx-toss-1, .la-folder-search-2__fx-toss-2, .la-folder-search-2__fx-toss-3 { transform-box: view-box; transform-origin: 12.5px 14px; opacity: 0; }
.la-folder-search-2:hover .la-folder-search-2__closed, .la-folder-search-2.la-on .la-folder-search-2__closed { animation: la-folder-search-2-swap 1.2s steps(1, end) both; }
.la-folder-search-2:hover .la-folder-search-2__fx-back, .la-folder-search-2.la-on .la-folder-search-2__fx-back { animation: la-folder-search-2-show 1.2s steps(1, end) both; }
.la-folder-search-2:hover .la-folder-search-2__fx-flap, .la-folder-search-2.la-on .la-folder-search-2__fx-flap { animation: la-folder-search-2-flap 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__folder, .la-folder-search-2.la-on .la-folder-search-2__folder { animation: la-folder-search-2-thud 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-inside, .la-folder-search-2.la-on .la-folder-search-2__fx-inside { animation: la-folder-search-2-inside 1.2s steps(1, end) both; }
.la-folder-search-2:hover .la-folder-search-2__fx-inside-lens, .la-folder-search-2.la-on .la-folder-search-2__fx-inside-lens { animation: la-folder-search-2-dive 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__hole, .la-folder-search-2.la-on .la-folder-search-2__hole { animation: la-folder-search-2-dive 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-toss-1, .la-folder-search-2.la-on .la-folder-search-2__fx-toss-1 { animation: la-folder-search-2-toss-1 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-toss-2, .la-folder-search-2.la-on .la-folder-search-2__fx-toss-2 { animation: la-folder-search-2-toss-2 1.2s both; }
.la-folder-search-2:hover .la-folder-search-2__fx-toss-3, .la-folder-search-2.la-on .la-folder-search-2__fx-toss-3 { animation: la-folder-search-2-toss-3 1.2s both; }
@keyframes la-folder-search-2-swap {
  0% { opacity: 1; }
  3% { opacity: 0; }
  82%, 100% { opacity: 1; }
}
@keyframes la-folder-search-2-show {
  0% { opacity: 0; }
  3% { opacity: 1; }
  82%, 100% { opacity: 0; }
}
@keyframes la-folder-search-2-flap {
  0% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; animation-timing-function: steps(1, end); }
  3% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  14%, 75% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.9% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { transform: translateX(1px) skewX(8deg) scaleY(1.4); opacity: 0; }
}
@keyframes la-folder-search-2-thud {
  0%, 81% { transform: none; animation-timing-function: steps(1, end); }
  82% { transform: translateY(1.8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  100%, 100% { transform: none; }
}
@keyframes la-folder-search-2-inside {
  0% { opacity: 0; }
  3% { opacity: 1; }
  40%, 100% { opacity: 0; }
}
@keyframes la-folder-search-2-dive {
  0%, 3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { transform: translateY(-13px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  34%, 99% { transform: translateY(5px); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-folder-search-2-toss-1 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  35% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.15, .7, .45, 1); }
  51% { transform: translate(-8.399999999999999px, -20px) rotate(-56deg); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  62% { transform: translate(-12px, -15px) rotate(-80deg) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  62.1%, 100% { transform: translate(-12px, -15px) rotate(-80deg) scale(.3); opacity: 0; }
}
@keyframes la-folder-search-2-toss-2 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  45% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.15, .7, .45, 1); }
  61% { transform: translate(7.699999999999999px, -20px) rotate(56deg); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  72% { transform: translate(11px, -15px) rotate(80deg) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  72.1%, 100% { transform: translate(11px, -15px) rotate(80deg) scale(.3); opacity: 0; }
}
@keyframes la-folder-search-2-toss-3 {
  0% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  57% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.15, .7, .45, 1); }
  73% { transform: translate(-5.6px, -20px) rotate(-49deg); opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  84% { transform: translate(-8px, -15px) rotate(-70deg) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  84.1%, 100% { transform: translate(-8px, -15px) rotate(-70deg) scale(.3); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-search-2 .la-folder-search-2__closed, .la-folder-search-2 .la-folder-search-2__fx-back, .la-folder-search-2 .la-folder-search-2__fx-flap, .la-folder-search-2 .la-folder-search-2__folder, .la-folder-search-2 .la-folder-search-2__fx-inside, .la-folder-search-2 .la-folder-search-2__fx-inside-lens, .la-folder-search-2 .la-folder-search-2__hole, .la-folder-search-2 .la-folder-search-2__fx-toss-1, .la-folder-search-2 .la-folder-search-2__fx-toss-2, .la-folder-search-2 .la-folder-search-2__fx-toss-3 { animation: none !important; } }
`

export function FolderSearch2Icon({ size = 24, animate, className, ...props }: FolderSearch2IconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const behindId = `la-folder-search-2-behind-${uid}`
  const holeId = `la-folder-search-2-hole-${uid}`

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
      className={`la-folder-search-2${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={behindId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="25" fill="white" />
        </mask>
        <mask id={holeId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <g className="la-folder-search-2__hole" stroke="black" strokeWidth={5} fill="black">
          <circle cx="11.5" cy="12.5" r="2.5" />
          <path d="M13.3 14.3 15 16" />
          </g>
        </mask>
      </defs>
      <g className="la-folder-search-2__folder">
        <g className="la-folder-search-2__closed">
          <circle cx="11.5" cy="12.5" r="2.5" />
          <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
          <path d="M13.3 14.3 15 16" />
        </g>
        <g mask={`url(#${holeId})`}>
          <path className="la-folder-search-2__fx-back" d="M20 12V8a2 2 0 0 0-2-2h-5.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2" />
        </g>
        <g mask={`url(#${behindId})`}>
          <path className="la-folder-search-2__fx-toss-1" d="M9.7 11.5h3.5999999999999996l2 2v5h-5.6z" strokeWidth={1.75} />
          <path className="la-folder-search-2__fx-toss-2" d="M9.7 11.5h3.5999999999999996l2 2v5h-5.6z" strokeWidth={1.75} />
          <path className="la-folder-search-2__fx-toss-3" d="M9.7 11.5h3.5999999999999996l2 2v5h-5.6z" strokeWidth={1.75} />
          <g className="la-folder-search-2__fx-inside">
            <g className="la-folder-search-2__fx-inside-lens">
              <circle className="la-folder-search-2__fx-inside-glass" cx="11.5" cy="12.5" r="2.5" />
              <path className="la-folder-search-2__fx-inside-handle" d="M13.3 14.3 15 16" />
            </g>
          </g>
        </g>
        <path className="la-folder-search-2__fx-flap" d="M6 16.5l1.1-3.2A2 2 0 0 1 9 12H20a2 2 0 0 1 1.94 2.5l-1 4A2 2 0 0 1 19 20H4" />
      </g>
    </svg>
  )
}

export default FolderSearch2Icon
