import { type SVGProps, useId } from 'react'

export interface PanelBottomPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hello, world: ink runs through the bottom panel and it is a terminal with a white prompt; a command is typed, enter, and the program starts up in
// the window above: two eyes, and a wink; then it is stopped and the ink runs back.
// Prompt and command are cut out of the solid panel with a mask.
const css = `
.la-panel-bottom-playful .la-panel-bottom-playful__fx-side, .la-panel-bottom-playful .la-panel-bottom-playful__fx-type, .la-panel-bottom-playful .la-panel-bottom-playful__fx-eye, .la-panel-bottom-playful .la-panel-bottom-playful__fx-wink { opacity: 0; }
.la-panel-bottom-playful .la-panel-bottom-playful__fx-eyes { opacity: 0; transform-box: view-box; transform-origin: 12px 8px; }
.la-panel-bottom-playful .la-panel-bottom-playful__fx-side { transform-box: view-box; transform-origin: 3px 18px; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__fx-side, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__fx-side { animation: la-panel-bottom-playful-side 1.4s both; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__fx-type, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__fx-type { animation: la-panel-bottom-playful-type 1.4s both; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__knock, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__knock { animation: la-panel-bottom-playful-knock 1.4s both; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__fx-eyes, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__fx-eyes { animation: la-panel-bottom-playful-eyes 1.4s both; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__fx-eye, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__fx-eye { animation: la-panel-bottom-playful-eye 1.4s both; }
.la-panel-bottom-playful:hover .la-panel-bottom-playful__fx-wink, .la-panel-bottom-playful.la-on .la-panel-bottom-playful__fx-wink { animation: la-panel-bottom-playful-wink 1.4s both; }
@keyframes la-panel-bottom-playful-side {
  0% { opacity: 0; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  2.14% { opacity: 1; transform: scaleX(.01); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.57%, 85.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: scaleX(.01); animation-timing-function: steps(1, end); }
  95.07%, 100% { opacity: 0; transform: scaleX(.01); }
}
@keyframes la-panel-bottom-playful-type {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  18.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.9; animation-timing-function: steps(5, end); }
  37.14%, 95.07% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  95.14%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-panel-bottom-playful-knock {
  0%, 41.36% { transform: none; animation-timing-function: steps(1, end); }
  41.43% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.14%, 100% { transform: none; }
}
@keyframes la-panel-bottom-playful-eyes {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  41.43% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50%, 80.71% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86.43% { opacity: 1; transform: scale(.3); animation-timing-function: steps(1, end); }
  86.5%, 100% { opacity: 0; transform: none; }
}
@keyframes la-panel-bottom-playful-eye {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  41.43% { opacity: 1; animation-timing-function: steps(1, end); }
  62.86% { opacity: 0; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 1; }
}
@keyframes la-panel-bottom-playful-wink {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  62.86% { opacity: 1; animation-timing-function: steps(1, end); }
  72.14%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-panel-bottom-playful .la-panel-bottom-playful__fx-side, .la-panel-bottom-playful .la-panel-bottom-playful__fx-type, .la-panel-bottom-playful .la-panel-bottom-playful__knock, .la-panel-bottom-playful .la-panel-bottom-playful__fx-eyes, .la-panel-bottom-playful .la-panel-bottom-playful__fx-eye, .la-panel-bottom-playful .la-panel-bottom-playful__fx-wink { animation: none !important; } }
`

export function PanelBottomPlayfulIcon({ size = 24, animate, className, ...props }: PanelBottomPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frameId = `la-panel-bottom-playful-frame-${uid}`
  const promptId = `la-panel-bottom-playful-prompt-${uid}`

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
      className={`la-panel-bottom-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={frameId}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </clipPath>
        <mask id={promptId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g stroke="black" strokeWidth={1.5}>
            <path d="m6 16.9 1.4 1.2L6 19.3" />
            <path className="la-panel-bottom-playful__fx-type" pathLength={1} d="M10 19h7" />
          </g>
        </mask>
      </defs>
      <g className="la-panel-bottom-playful__knock">
        <g clipPath={`url(#${frameId})`}>
          <g mask={`url(#${promptId})`}>
            <path className="la-panel-bottom-playful__fx-side" fill="currentColor" stroke="none" d="M3 21 3 15 21 15 21 21z" />
          </g>
        </g>
        <g className="la-panel-bottom-playful__fx-eyes">
          <path className="la-panel-bottom-playful__fx-eyes-l" strokeWidth={2.2} d="M9 8.7v.9" />
          <path className="la-panel-bottom-playful__fx-eye" strokeWidth={2.2} d="M15 8.7v.9" />
          <path className="la-panel-bottom-playful__fx-wink" d="M13.7 9.15h2.6" />
        </g>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 15h18" />
      </g>
    </svg>
  )
}

export default PanelBottomPlayfulIcon
