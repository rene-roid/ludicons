import { useId, type SVGProps } from 'react'

export interface FolderPenPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Doodling on the folder: the pen dots one eye, dots the other, sweeps a big smile under them and goes back to its corner; the face winks, and is rubbed out again.
const css = `
.la-folder-pen-playful { overflow: visible; }
.la-folder-pen-playful__pen, .la-folder-pen-playful__clear { transform-box: view-box; transform-origin: 2.4px 19.6px; }
.la-folder-pen-playful__fx-heal, .la-folder-pen-playful__fx-one, .la-folder-pen-playful__fx-two, .la-folder-pen-playful__fx-smile, .la-folder-pen-playful__fx-wink { opacity: 0; }
.la-folder-pen-playful:hover .la-folder-pen-playful__pen, .la-folder-pen-playful.la-on .la-folder-pen-playful__pen { animation: la-folder-pen-playful-draw 1.2s both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__clear, .la-folder-pen-playful.la-on .la-folder-pen-playful__clear { animation: la-folder-pen-playful-draw 1.2s both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__fx-heal, .la-folder-pen-playful.la-on .la-folder-pen-playful__fx-heal { animation: la-folder-pen-playful-heal 1.2s both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__fx-one, .la-folder-pen-playful.la-on .la-folder-pen-playful__fx-one { animation: la-folder-pen-playful-one 1.2s steps(1, end) both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__fx-two, .la-folder-pen-playful.la-on .la-folder-pen-playful__fx-two { animation: la-folder-pen-playful-two 1.2s steps(1, end) both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__fx-wink, .la-folder-pen-playful.la-on .la-folder-pen-playful__fx-wink { animation: la-folder-pen-playful-wink 1.2s steps(1, end) both; }
.la-folder-pen-playful:hover .la-folder-pen-playful__fx-smile, .la-folder-pen-playful.la-on .la-folder-pen-playful__fx-smile { animation: la-folder-pen-playful-smile 1.2s both; }
@keyframes la-folder-pen-playful-draw {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  15% { transform: translate(12.6px, -11.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  18%, 20% { transform: translate(12.6px, -9.8px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  25% { transform: translate(14.6px, -11.8px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  30%, 32% { transform: translate(16.6px, -9.8px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  39%, 41% { transform: translate(12.2px, -6.4px) rotate(-24deg); animation-timing-function: ease-in; }
  45% { transform: translate(13px, -4.8px) rotate(-24deg); animation-timing-function: linear; }
  48% { transform: translate(14.6px, -4.1px) rotate(-24deg); animation-timing-function: linear; }
  51% { transform: translate(16.2px, -4.8px) rotate(-24deg); animation-timing-function: ease-out; }
  55%, 58% { transform: translate(17px, -6.4px) rotate(-24deg); animation-timing-function: cubic-bezier(.45, 0, .2, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-folder-pen-playful-heal {
  0% { opacity: 0; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  3% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: cubic-bezier(.3, .3, .3, 1); }
  16%, 64% { opacity: 1; stroke-dasharray: 16.6 60; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  74% { opacity: 1; stroke-dasharray: 0 60; animation-timing-function: steps(1, end); }
  74.1%, 100% { opacity: 0; stroke-dasharray: 0 60; }
}
@keyframes la-folder-pen-playful-one {
  0% { opacity: 0; }
  18% { opacity: 1; }
  94%, 100% { opacity: 0; }
}
@keyframes la-folder-pen-playful-two {
  0% { opacity: 0; }
  30% { opacity: 1; }
  79% { opacity: 0; }
  87% { opacity: 1; }
  94%, 100% { opacity: 0; }
}
@keyframes la-folder-pen-playful-wink {
  0% { opacity: 0; }
  79% { opacity: 1; }
  87%, 100% { opacity: 0; }
}
@keyframes la-folder-pen-playful-smile {
  0% { opacity: 0; stroke-dasharray: 0 20; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  41% { opacity: 1; stroke-dasharray: 0 20; stroke-dashoffset: 0; animation-timing-function: linear; }
  55%, 88% { opacity: 1; stroke-dasharray: 7 20; stroke-dashoffset: 0; animation-timing-function: ease-in; }
  96% { opacity: 1; stroke-dasharray: 7 20; stroke-dashoffset: -6.8; animation-timing-function: steps(1, end); }
  96.1%, 100% { opacity: 0; stroke-dasharray: 7 20; stroke-dashoffset: -6.8; }
}
@media (prefers-reduced-motion: reduce) { .la-folder-pen-playful .la-folder-pen-playful__pen, .la-folder-pen-playful .la-folder-pen-playful__clear, .la-folder-pen-playful .la-folder-pen-playful__fx-heal, .la-folder-pen-playful .la-folder-pen-playful__fx-one, .la-folder-pen-playful .la-folder-pen-playful__fx-two, .la-folder-pen-playful .la-folder-pen-playful__fx-wink, .la-folder-pen-playful .la-folder-pen-playful__fx-smile { animation: none !important; } }
`

export function FolderPenPlayfulIcon({ size = 24, animate, className, ...props }: FolderPenPlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clearId = `la-folder-pen-playful-clear-${uid}`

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
      className={`la-folder-pen-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={clearId} maskUnits="userSpaceOnUse" stroke="none" x="-14" y="-14" width="52" height="38">
          <rect x="-14" y="-14" width="52" height="52" fill="white" />
          <path className="la-folder-pen-playful__clear" d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" fill="black" stroke="black" strokeWidth={4.4} />
        </mask>
      </defs>
      <g mask={`url(#${clearId})`}>
        <path className="la-folder-pen-playful__fx-heal" d="M2 11.5V18a2 2 0 0 0 2 2h6.5" />
        <path className="la-folder-pen-playful__fx-one" d="M15 10.6v.01" strokeWidth={2.4} />
        <path className="la-folder-pen-playful__fx-two" d="M19 10.6v.01" strokeWidth={2.4} />
        <path className="la-folder-pen-playful__fx-wink" d="M18.2 10.6h1.6" />
        <path className="la-folder-pen-playful__fx-smile" d="M14.6 14c.5 1.5 1.4 2.3 2.4 2.3s1.9-.8 2.4-2.3" />
      </g>
      <g>
        <path d="M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5" />
      </g>
      <path className="la-folder-pen-playful__pen" d="M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default FolderPenPlayfulIcon
