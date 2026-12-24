import { type SVGProps } from 'react'

export interface FaceGrinningIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Laughing: the eyes squeeze into two arches and the open mouth drops wide twice, ha, ha, then the face goes back to
// its grin.
const css = `
.la-face-grinning .la-face-grinning__fx-arch { opacity: 0; }
.la-face-grinning .la-face-grinning__mouth { transform-box: view-box; transform-origin: 12px 14px; }
.la-face-grinning:hover .la-face-grinning__eye, .la-face-grinning.la-on .la-face-grinning__eye { animation: la-face-grinning-eye 1.05s both; }
.la-face-grinning:hover .la-face-grinning__fx-arch, .la-face-grinning.la-on .la-face-grinning__fx-arch { animation: la-face-grinning-fx-arch 1.05s both; }
.la-face-grinning:hover .la-face-grinning__mouth, .la-face-grinning.la-on .la-face-grinning__mouth { animation: la-face-grinning-mouth 1.05s both; }
@keyframes la-face-grinning-eye {
  0% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  8.57% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: steps(1, end); }
  8.67% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 0; animation-timing-function: steps(1, end); }
  81.9% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.96; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.29%, 100% { stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; opacity: 1; }
}
@keyframes la-face-grinning-fx-arch {
  0% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; animation-timing-function: steps(1, end); }
  8.57% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.86%, 64.76% { stroke-dasharray: 1 2.1; stroke-dashoffset: 0; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  81.9% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 1; animation-timing-function: steps(1, end); }
  82%, 100% { stroke-dasharray: 0.02 2.1; stroke-dashoffset: -0.49; opacity: 0; }
}
@keyframes la-face-grinning-mouth {
  0%, 5.71% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  24.76% { transform: translateY(-1px) scale(1.06, 1.5); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  40.95% { transform: translateY(-.4px) scale(1.02, 1.12); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  57.14%, 62.86% { transform: translateY(-1px) scale(1.06, 1.5); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.19%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-face-grinning .la-face-grinning__eye, .la-face-grinning .la-face-grinning__fx-arch, .la-face-grinning .la-face-grinning__mouth { animation: none !important; } }
`

export function FaceGrinningIcon({ size = 24, animate, className, ...props }: FaceGrinningIconProps) {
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
      className={`la-face-grinning${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-face-grinning__eye" pathLength={1} d="M15 10V9" />
      <path className="la-face-grinning__eye" pathLength={1} d="M9 10V9" />
      <path className="la-face-grinning__fx-arch" pathLength={1} d="M13.1 10.4C14 8.53 16 8.53 16.9 10.4" />
      <path className="la-face-grinning__fx-arch" pathLength={1} d="M7.1 10.4C8 8.53 10 8.53 10.9 10.4" />
      <path className="la-face-grinning__mouth" d="M7.084 14.302a5.12 5.12 0 0 0 9.833 0 .24.24 0 0 0-.235-.302H7.32a.24.24 0 0 0-.235.302" />
      <circle cx="12" cy="12" r="10" />
    </svg>
  )
}

export default FaceGrinningIcon
