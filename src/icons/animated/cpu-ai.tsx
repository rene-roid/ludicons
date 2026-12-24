import { type SVGProps, useId } from 'react'

export interface CpuAiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thinking: the pins pump in and out in turn, the letters AI run back and the AI star opens in their place; it closes
// again and the letters are written back.
const css = `
.la-cpu-ai .la-cpu-ai__pins-a, .la-cpu-ai .la-cpu-ai__pins-b { transform-box: view-box; transform-origin: 12px 12px; }
.la-cpu-ai .la-cpu-ai__fx-star { transform-box: view-box; transform-origin: 12px 12px; transform: scale(0); }
.la-cpu-ai:hover .la-cpu-ai__pins-a, .la-cpu-ai.la-on .la-cpu-ai__pins-a { animation: la-cpu-ai-pins-a 1.1s both; }
.la-cpu-ai:hover .la-cpu-ai__pins-b, .la-cpu-ai.la-on .la-cpu-ai__pins-b { animation: la-cpu-ai-pins-b 1.1s both; }
.la-cpu-ai:hover .la-cpu-ai__leg-1, .la-cpu-ai.la-on .la-cpu-ai__leg-1 { animation: la-cpu-ai-leg-1 1.1s both; }
.la-cpu-ai:hover .la-cpu-ai__leg-2, .la-cpu-ai.la-on .la-cpu-ai__leg-2 { animation: la-cpu-ai-leg-2 1.1s both; }
.la-cpu-ai:hover .la-cpu-ai__leg-3, .la-cpu-ai.la-on .la-cpu-ai__leg-3 { animation: la-cpu-ai-leg-3 1.1s both; }
.la-cpu-ai:hover .la-cpu-ai__fx-star, .la-cpu-ai.la-on .la-cpu-ai__fx-star { animation: la-cpu-ai-fx-star 1.1s both; }
@keyframes la-cpu-ai-pins-a {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  13.64% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.18%, 39.09% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  52.73% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.27%, 100% { transform: none; }
}
@keyframes la-cpu-ai-pins-b {
  0%, 13.64% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  28.18% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.73%, 52.73% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  67.27% { transform: scale(.8); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  83.64%, 100% { transform: none; }
}
@keyframes la-cpu-ai-leg-1 {
  0%, 2.73% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  15.45% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  15.55% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  71.82% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  89.09%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-cpu-ai-leg-2 {
  0%, 0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.73% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  12.82% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  77.27% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  94.55%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-cpu-ai-leg-3 {
  0%, 0% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  12.73% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  12.82% { opacity: 0; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: steps(1, end); }
  80.91% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 1.02; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  98.18%, 100% { opacity: 1; stroke-dasharray: 1.05 3; stroke-dashoffset: 0; }
}
@keyframes la-cpu-ai-fx-star {
  0%, 11.82% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  36.36%, 55.45% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  71.82%, 100% { transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-cpu-ai .la-cpu-ai__pins-a, .la-cpu-ai .la-cpu-ai__pins-b, .la-cpu-ai .la-cpu-ai__leg-1, .la-cpu-ai .la-cpu-ai__leg-2, .la-cpu-ai .la-cpu-ai__leg-3, .la-cpu-ai .la-cpu-ai__fx-star { animation: none !important; } }
`

export function CpuAiIcon({ size = 24, animate, className, ...props }: CpuAiIconProps) {
  const id = `la-cpu-ai-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-cpu-ai${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-outside`}><path clipRule="evenodd" d="M0 0h24v24H0zM5 5v14h14V5z" /></clipPath>
      </defs>
      <g clipPath={`url(#${id}-outside)`}>
        <g className="la-cpu-ai__pins-a">
          <path d="M12 20v2" />
          <path d="M2 7h2" />
          <path d="M17 2v2" />
          <path d="M20 12h2" />
          <path d="M2 17h2" />
          <path d="M7 2v2" />
        </g>
        <g className="la-cpu-ai__pins-b">
          <path d="M12 2v2" />
          <path d="M17 20v2" />
          <path d="M2 12h2" />
          <path d="M20 7h2" />
          <path d="M7 20v2" />
          <path d="M20 17h2" />
        </g>
      </g>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path className="la-cpu-ai__leg-3" pathLength={1} d="M16 9v6" />
      <path className="la-cpu-ai__leg-2" pathLength={1} d="M8 13h4" />
      <path className="la-cpu-ai__leg-1" pathLength={1} d="M8 15v-4a2 2 0 0 1 4 0v4" />
      <path className="la-cpu-ai__fx-star" fill="currentColor" strokeWidth={1} d="M12 6.7C12.7 10.3 13.7 11.3 17.3 12C13.7 12.7 12.7 13.7 12 17.3C11.3 13.7 10.3 12.7 6.7 12C10.3 11.3 11.3 10.3 12 6.7z" />
    </svg>
  )
}

export default CpuAiIcon
