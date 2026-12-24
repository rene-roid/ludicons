import { type SVGProps, useId } from 'react'

export interface CloudOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Offline: the slash is pulled back, the cloud heals and comes on line, filling up solid while white arrows stream
// up through it; then the slash strikes, the upload stops dead in the middle and the ink drains out along the cut.
const css = `
.la-cloud-off .la-cloud-off__fx-gap-br { opacity: 0; }
.la-cloud-off .la-cloud-off__fx-gap-tl { opacity: 0; }
.la-cloud-off .la-cloud-off__fx-ink { opacity: 0; }
.la-cloud-off .la-cloud-off__fx-cut { opacity: 0; }
.la-cloud-off:hover .la-cloud-off__slash, .la-cloud-off.la-on .la-cloud-off__slash { animation: la-cloud-off-slash 1.25s both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-br, .la-cloud-off.la-on .la-cloud-off__fx-gap-br { animation: la-cloud-off-gap-br-show 1.25s both; }
.la-cloud-off:hover .la-cloud-off__fx-gap-tl, .la-cloud-off.la-on .la-cloud-off__fx-gap-tl { animation: la-cloud-off-gap-tl-show 1.25s both; }
.la-cloud-off:hover .la-cloud-off__fx-ink, .la-cloud-off.la-on .la-cloud-off__fx-ink { animation: la-cloud-off-fill 1.25s both, la-cloud-off-ink-show 1.25s both; }
.la-cloud-off:hover .la-cloud-off__arrows, .la-cloud-off.la-on .la-cloud-off__arrows { animation: la-cloud-off-stream 1.25s both; }
.la-cloud-off:hover .la-cloud-off__fx-cut, .la-cloud-off.la-on .la-cloud-off__fx-cut { animation: la-cloud-off-drain 1.25s both; }
@keyframes la-cloud-off-slash {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  13.6% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: steps(1, end); }
  13.68% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.1; animation-timing-function: steps(1, end); }
  55.2% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.98; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  62.4%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-cloud-off-gap-br-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  7.2% { opacity: 1; animation-timing-function: steps(1, end); }
  62.08%, 100% { opacity: 0; }
}
@keyframes la-cloud-off-gap-tl-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.8% { opacity: 1; animation-timing-function: steps(1, end); }
  58%, 100% { opacity: 0; }
}
@keyframes la-cloud-off-fill {
  0% { transform: translate(0px, 16px); animation-timing-function: linear; }
  15.2% { transform: translate(0px, 16px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { transform: none; animation-timing-function: linear; }
  89.6%, 100% { transform: none; }
}
@keyframes la-cloud-off-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  14.8% { opacity: 1; animation-timing-function: steps(1, end); }
  89.6%, 100% { opacity: 0; }
}
@keyframes la-cloud-off-stream {
  0% { transform: none; animation-timing-function: linear; }
  18.4% { transform: none; animation-timing-function: cubic-bezier(.35, 0, .6, .8); }
  62.4% { transform: translate(0px, -27px); animation-timing-function: steps(1, end); }
  90%, 100% { transform: none; }
}
@keyframes la-cloud-off-drain {
  0% { stroke-width: 5.4; opacity: 0; animation-timing-function: steps(1, end); }
  62.4% { stroke-width: 5.4; opacity: 1; animation-timing-function: linear; }
  70.4% { stroke-width: 5.4; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  88.8% { stroke-width: 25; opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { stroke-width: 5.4; opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-off .la-cloud-off__slash, .la-cloud-off .la-cloud-off__fx-gap-br, .la-cloud-off .la-cloud-off__fx-gap-tl, .la-cloud-off .la-cloud-off__fx-ink, .la-cloud-off .la-cloud-off__arrows, .la-cloud-off .la-cloud-off__fx-cut { animation: none !important; } }
`

export function CloudOffIcon({ size = 24, animate, className, ...props }: CloudOffIconProps) {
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
      className={`la-cloud-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-cloud-off-cloud-${uid}`}>
          <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
        </clipPath>
        <mask id={`la-cloud-off-sky-${uid}`} maskUnits="userSpaceOnUse" x="-12" y="-20" width="48" height="70">
          <path fill="#fff" stroke="none" d="M-12 -20h48v70h-48z" />
          <g className="la-cloud-off__arrows" stroke="#000">
            <path d="M12 17.2v-7M8.8 12.9 12 9.7l3.2 3.2" transform="translate(-1.6 12.4)" />
            <path d="M12 17.2v-7M8.8 12.9 12 9.7l3.2 3.2" transform="translate(-1.6 25.4)" />
          </g>
          <path className="la-cloud-off__fx-cut" stroke="#000" d="m-4-4 32 32" />
        </mask>
      </defs>
      <g mask={`url(#la-cloud-off-sky-${uid})`}>
        <g clipPath={`url(#la-cloud-off-cloud-${uid})`}>
          <path className="la-cloud-off__fx-ink" fill="currentColor" stroke="none" d="M0 4h24v16H0z" />
        </g>
      </g>
      <path className="la-cloud-off__fx-gap-tl" d="M5.79 5.78A7 7 0 0 1 10.94 5.274" />
      <path className="la-cloud-off__fx-gap-br" d="M21.722 16.057A4.5 4.5 0 0 1 18.796 18.81" />
      <path d="M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057" />
      <path d="M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78" />
      <path className="la-cloud-off__slash" pathLength={1} d="m2 2 20 20" />
    </svg>
  )
}

export default CloudOffIcon
