import type { SVGProps } from 'react'

export interface HeadsetIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Answering a call: the mic boom slides up out of the way while the caller is heard in both earcups, solid for a
// beat, then the boom slides out and the reply opens from it as a speech bubble and draws back in.
const css = `
.la-headset .la-headset__fx-cup { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-headset .la-headset__fx-bubble { opacity: 0; transform-box: view-box; transform-origin: 12px 19px; }
.la-headset:hover .la-headset__fx-cup, .la-headset.la-on .la-headset__fx-cup { animation: la-headset-cup 1.2s both; }
.la-headset:hover .la-headset__boom, .la-headset.la-on .la-headset__boom { animation: la-headset-boom 1.2s both; }
.la-headset:hover .la-headset__fx-bubble, .la-headset.la-on .la-headset__fx-bubble { animation: la-headset-bubble 1.2s both; }
@keyframes la-headset-cup {
  0% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  15% { opacity: 1; transform: scale(1.12); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  21% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34% { opacity: 1; transform: scale(0); animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: scale(0); }
}
@keyframes la-headset-boom {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  14%, 30% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  42%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-headset-bubble {
  0%, 38% { opacity: 1; transform: scale(0); animation-timing-function: cubic-bezier(.3, .3, .2, 1); }
  52%, 76% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  93%, 100% { opacity: 1; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-headset .la-headset__fx-cup, .la-headset .la-headset__boom, .la-headset .la-headset__fx-bubble { animation: none !important; } }
`

export function HeadsetIcon({ size = 24, animate, className, ...props }: HeadsetIconProps) {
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
      className={`la-headset${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
      <path className="la-headset__boom" pathLength={1} d="M21 16v2a4 4 0 0 1-4 4h-5" />
      <path className="la-headset__fx-cup" fill="currentColor" d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path className="la-headset__fx-cup" fill="currentColor" d="M21 11h-3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2z" />
      {/* the reply: a solid bubble with its dots cut out */}
      <path className="la-headset__fx-bubble" fill="currentColor" fillRule="evenodd" stroke="none" d="M9.4 4.6h5.2a2.6 2.6 0 0 1 0 5.2h-.9L12 13l-1.7-3.2h-.9a2.6 2.6 0 0 1 0-5.2zM8.7 7.2a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0zM11.25 7.2a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0zM13.8 7.2a.75.75 0 1 0 1.5 0a.75.75 0 1 0-1.5 0z" />
    </svg>
  )
}

export default HeadsetIcon
