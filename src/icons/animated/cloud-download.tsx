import type { SVGProps } from 'react'

export interface CloudDownloadIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Downloaded: the arrow is reeled up into the cloud, hangs there a beat, then is let go and falls out of it under
// gravity, stretching as it falls, and lands on its tip with a squash that it holds a moment before easing back; the
// cloud, lighter, gives a lift as it lets go. The arrow scales about its tip, so the landing never pokes lower.
const css = `
.la-cloud-download .la-cloud-download__arrow { transform-box: view-box; transform-origin: 12px 21px; }
.la-cloud-download:hover .la-cloud-download__arrow, .la-cloud-download.la-on .la-cloud-download__arrow { animation: la-cloud-download-drop 1s both; }
.la-cloud-download:hover .la-cloud-download__cloud, .la-cloud-download.la-on .la-cloud-download__cloud { animation: la-cloud-download-lift 1s both; }
@keyframes la-cloud-download-drop {
  0% { transform: none; animation-timing-function: ease-in-out; }
  30% { transform: translateY(-3px); animation-timing-function: ease-in-out; }
  38% { transform: translateY(-3.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52% { transform: translateY(-.2px) scaleY(1.12); animation-timing-function: linear; }
  54% { transform: scale(1.08, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  60% { transform: scale(1.08, .8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  80%, 100% { transform: none; }
}
@keyframes la-cloud-download-lift {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48% { transform: translateY(-1px); animation-timing-function: ease-in-out; }
  78%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-cloud-download .la-cloud-download__arrow, .la-cloud-download .la-cloud-download__cloud { animation: none !important; } }
`

export function CloudDownloadIcon({ size = 24, animate, className, ...props }: CloudDownloadIconProps) {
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
      className={`la-cloud-download${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-cloud-download__cloud" d="M5 16.748A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
      <g className="la-cloud-download__arrow">
        <path d="M12 21v-8" />
        <path d="m9 18 3 3 3-3" />
      </g>
    </svg>
  )
}

export default CloudDownloadIcon
