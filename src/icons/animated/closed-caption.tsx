import { type SVGProps } from 'react'

export interface ClosedCaptionIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Speech to text: the letters clear the screen, somebody talks (a sound wave dances across it), the wave dies down
// to a row of dots and what was said is typed out as two lines of words; then the letters are written back.
const css = `
.la-closed-caption .la-closed-caption__fx-b1, .la-closed-caption .la-closed-caption__fx-b2, .la-closed-caption .la-closed-caption__fx-b3, .la-closed-caption .la-closed-caption__fx-b4, .la-closed-caption .la-closed-caption__fx-b5, .la-closed-caption .la-closed-caption__fx-w1, .la-closed-caption .la-closed-caption__fx-w2, .la-closed-caption .la-closed-caption__fx-w3, .la-closed-caption .la-closed-caption__fx-w4 { opacity: 0; }
.la-closed-caption:hover .la-closed-caption__c1, .la-closed-caption.la-on .la-closed-caption__c1 { animation: la-closed-caption-c1 1.25s both; }
.la-closed-caption:hover .la-closed-caption__c2, .la-closed-caption.la-on .la-closed-caption__c2 { animation: la-closed-caption-c2 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-b1, .la-closed-caption.la-on .la-closed-caption__fx-b1 { animation: la-closed-caption-fx-b1 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-b2, .la-closed-caption.la-on .la-closed-caption__fx-b2 { animation: la-closed-caption-fx-b2 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-b3, .la-closed-caption.la-on .la-closed-caption__fx-b3 { animation: la-closed-caption-fx-b3 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-b4, .la-closed-caption.la-on .la-closed-caption__fx-b4 { animation: la-closed-caption-fx-b4 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-b5, .la-closed-caption.la-on .la-closed-caption__fx-b5 { animation: la-closed-caption-fx-b5 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-w1, .la-closed-caption.la-on .la-closed-caption__fx-w1 { animation: la-closed-caption-fx-w1 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-w2, .la-closed-caption.la-on .la-closed-caption__fx-w2 { animation: la-closed-caption-fx-w2 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-w3, .la-closed-caption.la-on .la-closed-caption__fx-w3 { animation: la-closed-caption-fx-w3 1.25s both; }
.la-closed-caption:hover .la-closed-caption__fx-w4, .la-closed-caption.la-on .la-closed-caption__fx-w4 { animation: la-closed-caption-fx-w4 1.25s both; }
@keyframes la-closed-caption-c1 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  12.08% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  78.4% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-closed-caption-c2 {
  0% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  12.08% { opacity: 0; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: steps(1, end); }
  78.4% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  95.2% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
  100% { opacity: 1; stroke-dasharray: 1.05 1.6; stroke-dashoffset: 0; }
}
@keyframes la-closed-caption-fx-b1 {
  0% { opacity: 0; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { opacity: 1; stroke-dasharray: 1.5 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; stroke-dasharray: 2.6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; stroke-dasharray: 2.4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: .01 20; }
  100% { opacity: 0; stroke-dasharray: .01 20; }
}
@keyframes la-closed-caption-fx-b2 {
  0% { opacity: 0; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { opacity: 1; stroke-dasharray: 3.8 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; stroke-dasharray: 1.2 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { opacity: 1; stroke-dasharray: 3.6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; stroke-dasharray: 1.4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: .01 20; }
  100% { opacity: 0; stroke-dasharray: .01 20; }
}
@keyframes la-closed-caption-fx-b3 {
  0% { opacity: 0; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { opacity: 1; stroke-dasharray: 1.6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; stroke-dasharray: 4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { opacity: 1; stroke-dasharray: 2 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; stroke-dasharray: 3.8 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: .01 20; }
  100% { opacity: 0; stroke-dasharray: .01 20; }
}
@keyframes la-closed-caption-fx-b4 {
  0% { opacity: 0; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { opacity: 1; stroke-dasharray: 4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; stroke-dasharray: 1.6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { opacity: 1; stroke-dasharray: 3.8 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; stroke-dasharray: 1.2 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: .01 20; }
  100% { opacity: 0; stroke-dasharray: .01 20; }
}
@keyframes la-closed-caption-fx-b5 {
  0% { opacity: 0; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  13.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.8% { opacity: 1; stroke-dasharray: 1 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28% { opacity: 1; stroke-dasharray: 3 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.2% { opacity: 1; stroke-dasharray: 1.4 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.4% { opacity: 1; stroke-dasharray: 2.6 20; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.6% { opacity: 1; stroke-dasharray: .01 20; animation-timing-function: steps(1, end); }
  50% { opacity: 0; stroke-dasharray: .01 20; }
  100% { opacity: 0; stroke-dasharray: .01 20; }
}
@keyframes la-closed-caption-fx-w1 {
  0% { opacity: 0; stroke-dasharray: .1 1.6; animation-timing-function: steps(1, end); }
  50.4% { opacity: 1; stroke-dasharray: .1 1.6; animation-timing-function: linear; }
  56% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: steps(1, end); }
  78.4% { opacity: 0; stroke-dasharray: 1.05 1.6; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; }
}
@keyframes la-closed-caption-fx-w2 {
  0% { opacity: 0; stroke-dasharray: .1 1.6; animation-timing-function: steps(1, end); }
  55.2% { opacity: 1; stroke-dasharray: .1 1.6; animation-timing-function: linear; }
  60.8% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: steps(1, end); }
  78.4% { opacity: 0; stroke-dasharray: 1.05 1.6; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; }
}
@keyframes la-closed-caption-fx-w3 {
  0% { opacity: 0; stroke-dasharray: .1 1.6; animation-timing-function: steps(1, end); }
  60% { opacity: 1; stroke-dasharray: .1 1.6; animation-timing-function: linear; }
  65.6% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: steps(1, end); }
  78.4% { opacity: 0; stroke-dasharray: 1.05 1.6; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; }
}
@keyframes la-closed-caption-fx-w4 {
  0% { opacity: 0; stroke-dasharray: .1 1.6; animation-timing-function: steps(1, end); }
  64.8% { opacity: 1; stroke-dasharray: .1 1.6; animation-timing-function: linear; }
  70.4% { opacity: 1; stroke-dasharray: 1.05 1.6; animation-timing-function: steps(1, end); }
  78.4% { opacity: 0; stroke-dasharray: 1.05 1.6; }
  100% { opacity: 0; stroke-dasharray: 1.05 1.6; }
}
@media (prefers-reduced-motion: reduce) { .la-closed-caption .la-closed-caption__c1, .la-closed-caption .la-closed-caption__c2, .la-closed-caption .la-closed-caption__fx-b1, .la-closed-caption .la-closed-caption__fx-b2, .la-closed-caption .la-closed-caption__fx-b3, .la-closed-caption .la-closed-caption__fx-b4, .la-closed-caption .la-closed-caption__fx-b5, .la-closed-caption .la-closed-caption__fx-w1, .la-closed-caption .la-closed-caption__fx-w2, .la-closed-caption .la-closed-caption__fx-w3, .la-closed-caption .la-closed-caption__fx-w4 { animation: none !important; } }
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
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path className="la-closed-caption__c1" pathLength={1} d="M10 9.17a3 3 0 1 0 0 5.66" />
      <path className="la-closed-caption__c2" pathLength={1} d="M17 9.17a3 3 0 1 0 0 5.66" />
      {/* the sound wave: each bar is two halves growing up and down from the middle */}
      <g className="la-closed-caption__fx-b1">
        <path className="la-closed-caption__fx-b1-up" d="M6 12V7" />
        <path className="la-closed-caption__fx-b1-down" d="M6 12v5" />
      </g>
      <g className="la-closed-caption__fx-b2">
        <path className="la-closed-caption__fx-b2-up" d="M9 12V7" />
        <path className="la-closed-caption__fx-b2-down" d="M9 12v5" />
      </g>
      <g className="la-closed-caption__fx-b3">
        <path className="la-closed-caption__fx-b3-up" d="M12 12V7" />
        <path className="la-closed-caption__fx-b3-down" d="M12 12v5" />
      </g>
      <g className="la-closed-caption__fx-b4">
        <path className="la-closed-caption__fx-b4-up" d="M15 12V7" />
        <path className="la-closed-caption__fx-b4-down" d="M15 12v5" />
      </g>
      <g className="la-closed-caption__fx-b5">
        <path className="la-closed-caption__fx-b5-up" d="M18 12V7" />
        <path className="la-closed-caption__fx-b5-down" d="M18 12v5" />
      </g>
      {/* the words */}
      <path className="la-closed-caption__fx-w1" pathLength={1} d="M6 10h2" />
      <path className="la-closed-caption__fx-w2" pathLength={1} d="M12 10h6" />
      <path className="la-closed-caption__fx-w3" pathLength={1} d="M6 14.5h6" />
      <path className="la-closed-caption__fx-w4" pathLength={1} d="M16 14.5h2" />
    </svg>
  )
}

export default ClosedCaptionIcon
