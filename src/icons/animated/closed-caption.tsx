import { type SVGProps } from 'react'

export interface ClosedCaptionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The caption comes up: the two Cs are wiped off the screen, two lines of subtitles are written across it and stay
// for a moment, and as they run off the way they were read the Cs are written back.
const css = `
.la-closed-caption .la-closed-caption__fx-line-1, .la-closed-caption .la-closed-caption__fx-line-2 { opacity: 0; }
.la-closed-caption:hover .la-closed-caption__c-1, .la-closed-caption.la-on .la-closed-caption__c-1 { animation: la-closed-caption-c-1 1.15s both; }
.la-closed-caption:hover .la-closed-caption__c-2, .la-closed-caption.la-on .la-closed-caption__c-2 { animation: la-closed-caption-c-2 1.15s both; }
.la-closed-caption:hover .la-closed-caption__fx-line-1, .la-closed-caption.la-on .la-closed-caption__fx-line-1 { animation: la-closed-caption-line-1 1.15s both; }
.la-closed-caption:hover .la-closed-caption__fx-line-2, .la-closed-caption.la-on .la-closed-caption__fx-line-2 { animation: la-closed-caption-line-2 1.15s both; }
@keyframes la-closed-caption-c-1 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  14.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  14.96% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  69.57% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  91.3%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-closed-caption-c-2 {
  0% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .7, 1); }
  20% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  20.17% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: steps(1, end); }
  73.91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.97; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65%, 100% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; }
}
@keyframes la-closed-caption-line-1 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  19.13% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  36.52%, 55.65% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  71.3% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  71.48%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; }
}
@keyframes la-closed-caption-line-2 {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: steps(1, end); }
  34.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.95; animation-timing-function: cubic-bezier(.4, 0, .4, 1); }
  46.96%, 60.87% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  74.78% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; animation-timing-function: steps(1, end); }
  74.96%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.97; }
}
@media (prefers-reduced-motion: reduce) { .la-closed-caption .la-closed-caption__c-1, .la-closed-caption .la-closed-caption__c-2, .la-closed-caption .la-closed-caption__fx-line-1, .la-closed-caption .la-closed-caption__fx-line-2 { animation: none !important; } }
`

export function ClosedCaptionIcon({ size = 24, animate, className, ...props }: ClosedCaptionIconProps) {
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
      className={`la-closed-caption${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-closed-caption__c-1" pathLength={1} d="M10 9.17a3 3 0 1 0 0 5.66" />
      <path className="la-closed-caption__c-2" pathLength={1} d="M17 9.17a3 3 0 1 0 0 5.66" />
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path className="la-closed-caption__fx-line-1" pathLength={1} d="M6 10h12" />
      <path className="la-closed-caption__fx-line-2" pathLength={1} d="M6 14.5h7" />
    </svg>
  )
}

export default ClosedCaptionIcon
