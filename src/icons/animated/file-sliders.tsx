import { useId, type SVGProps } from 'react'

export interface FileSlidersIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The dimmer: the top knob is pushed right across and darkness follows it over the page until it is night, the controls lit up
// white; the bottom knob is pulled left and drags the darkness out again; then both are set back.
// Two masks share the same moving darkness, so everything on the page swaps from ink to paper exactly at its edge.
const css = `
.la-file-sliders__fx-dark { opacity: 0; }
.la-file-sliders:hover .la-file-sliders__knob-1, .la-file-sliders.la-on .la-file-sliders__knob-1 { animation: la-file-sliders-push 1.25s both, la-file-sliders-fat 1.25s both; }
.la-file-sliders:hover .la-file-sliders__knob-2, .la-file-sliders.la-on .la-file-sliders__knob-2 { animation: la-file-sliders-pull 1.25s both, la-file-sliders-fat 1.25s both; }
.la-file-sliders:hover .la-file-sliders__fx-dark, .la-file-sliders.la-on .la-file-sliders__fx-dark { animation: la-file-sliders-show 1.25s both; }
.la-file-sliders:hover .la-file-sliders__fx-dark-level, .la-file-sliders.la-on .la-file-sliders__fx-dark-level { animation: la-file-sliders-level 1.25s both; }
@keyframes la-file-sliders-fat {
  0% { stroke-width: 2; animation-timing-function: ease-in-out; }
  12%, 78% { stroke-width: 3; animation-timing-function: ease-in-out; }
  96%, 100% { stroke-width: 2; }
}
@keyframes la-file-sliders-show {
  0%, 10% { opacity: 0; }
  10.1%, 77% { opacity: 1; }
  77.1%, 100% { opacity: 0; }
}
@keyframes la-file-sliders-push {
  0% { transform: none; animation-timing-function: ease-in-out; }
  11%, 13% { transform: translateX(-2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  35%, 78% { transform: translateX(6px); animation-timing-function: ease-in-out; }
  97%, 100% { transform: none; }
}
@keyframes la-file-sliders-pull {
  0%, 34% { transform: none; animation-timing-function: ease-in-out; }
  45%, 50% { transform: translateX(2px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  73%, 78% { transform: translateX(-6px); animation-timing-function: ease-in-out; }
  97%, 100% { transform: none; }
}
@keyframes la-file-sliders-level {
  0%, 12% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  35%, 50% { transform: translateX(17px); animation-timing-function: cubic-bezier(.45, 0, .35, 1); }
  74%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-sliders .la-file-sliders__knob-1, .la-file-sliders .la-file-sliders__knob-2, .la-file-sliders .la-file-sliders__fx-dark, .la-file-sliders .la-file-sliders__fx-dark-level { animation: none !important; } }
`

export function FileSlidersIcon({ size = 24, animate, className, ...props }: FileSlidersIconProps) {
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
      className={`la-file-sliders${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-sliders-page-${id}`}><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /></clipPath>
        <mask id={`la-file-sliders-ink-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g stroke="#000">
            <path d="M14 2v5a1 1 0 0 0 1 1h5" />
            <path d="M8 12h8" />
            <path className="la-file-sliders__knob-1" d="M10 11v2" />
            <path d="M8 17h8" />
            <path className="la-file-sliders__knob-2" d="M14 16v2" />
          </g>
        </mask>
        <mask id={`la-file-sliders-line-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-file-sliders__fx-dark">
            <rect className="la-file-sliders__fx-dark-level" x="-18" y="0" width="22" height="24" fill="#000" stroke="none" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-file-sliders-ink-${id})`}>
        <g clipPath={`url(#la-file-sliders-page-${id})`}>
          <g className="la-file-sliders__fx-dark">
            <rect className="la-file-sliders__fx-dark-level" x="-18" y="0" width="22" height="24" fill="currentColor" stroke="none" />
          </g>
        </g>
      </g>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <g mask={`url(#la-file-sliders-line-${id})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M8 12h8" />
        <path className="la-file-sliders__knob-1" d="M10 11v2" />
        <path d="M8 17h8" />
        <path className="la-file-sliders__knob-2" d="M14 16v2" />
      </g>
    </svg>
  )
}

export default FileSlidersIcon
