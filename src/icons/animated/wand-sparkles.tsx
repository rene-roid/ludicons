import { type SVGProps } from 'react'

export interface WandSparklesIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A touch of magic: the sparkles are drawn into the tip of the wand as it swings back, the tip lights up, and
// one flick sends them out to their places as big solid stars, which settle to their thin lines.
const css = `
.la-wand-sparkles .la-wand-sparkles__fx-tip, .la-wand-sparkles .la-wand-sparkles__fx-left, .la-wand-sparkles .la-wand-sparkles__fx-low, .la-wand-sparkles .la-wand-sparkles__fx-top { opacity: 0; }
.la-wand-sparkles { overflow: visible; }
.la-wand-sparkles .la-wand-sparkles__wand { transform-box: view-box; transform-origin: 8px 16px; }
.la-wand-sparkles .la-wand-sparkles__left, .la-wand-sparkles .la-wand-sparkles__fx-left { transform-box: view-box; transform-origin: 5px 8px; }
.la-wand-sparkles .la-wand-sparkles__low, .la-wand-sparkles .la-wand-sparkles__fx-low { transform-box: view-box; transform-origin: 19px 16px; }
.la-wand-sparkles .la-wand-sparkles__top, .la-wand-sparkles .la-wand-sparkles__fx-top { transform-box: view-box; transform-origin: 10px 3px; }
.la-wand-sparkles:hover .la-wand-sparkles__wand, .la-wand-sparkles.la-on .la-wand-sparkles__wand { animation: la-wand-sparkles-flick 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__fx-tip, .la-wand-sparkles.la-on .la-wand-sparkles__fx-tip { animation: la-wand-sparkles-tip 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__left, .la-wand-sparkles.la-on .la-wand-sparkles__left { animation: la-wand-sparkles-left 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__fx-left, .la-wand-sparkles.la-on .la-wand-sparkles__fx-left { animation: la-wand-sparkles-star-left 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__low, .la-wand-sparkles.la-on .la-wand-sparkles__low { animation: la-wand-sparkles-low 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__fx-low, .la-wand-sparkles.la-on .la-wand-sparkles__fx-low { animation: la-wand-sparkles-star-low 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__top, .la-wand-sparkles.la-on .la-wand-sparkles__top { animation: la-wand-sparkles-top 1s both; }
.la-wand-sparkles:hover .la-wand-sparkles__fx-top, .la-wand-sparkles.la-on .la-wand-sparkles__fx-top { animation: la-wand-sparkles-star-top 1s both; }
@keyframes la-wand-sparkles-flick {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  22%, 27% { transform: rotate(-13deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  38%, 100% { transform: none; }
}
@keyframes la-wand-sparkles-tip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  20% { opacity: 1; animation-timing-function: steps(1, end); }
  51% { opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  71%, 100% { opacity: 0; }
}
@keyframes la-wand-sparkles-left {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  21% { transform: translate(12.4px, -6px) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  21.1% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  66%, 100% { transform: none; opacity: 1; }
}
@keyframes la-wand-sparkles-star-left {
  0% { transform: translate(15.3px, -4.3px) scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  38% { transform: translate(15.3px, -4.3px) scale(.45); opacity: 1; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  58%, 66% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89% { transform: scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  89.1%, 100% { transform: scale(.2); opacity: 0; }
}
@keyframes la-wand-sparkles-low {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  21% { transform: translate(-1.6px, -14px) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  21.1% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  70.5%, 100% { transform: none; opacity: 1; }
}
@keyframes la-wand-sparkles-star-low {
  0% { transform: translate(1.3px, -12.3px) scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  42.5% { transform: translate(1.3px, -12.3px) scale(.45); opacity: 1; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  62.5%, 70.5% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.5% { transform: scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  93.6%, 100% { transform: scale(.2); opacity: 0; }
}
@keyframes la-wand-sparkles-top {
  0% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.5, 0, .7, .6); }
  21% { transform: translate(7.4px, -1px) scale(.3); opacity: 1; animation-timing-function: steps(1, end); }
  21.1% { transform: none; opacity: 0; animation-timing-function: steps(1, end); }
  75%, 100% { transform: none; opacity: 1; }
}
@keyframes la-wand-sparkles-star-top {
  0% { transform: translate(10.3px, 0.7px) scale(.45); opacity: 0; animation-timing-function: steps(1, end); }
  47% { transform: translate(10.3px, 0.7px) scale(.45); opacity: 1; animation-timing-function: cubic-bezier(.2, .6, .3, 1); }
  67%, 75% { transform: none; opacity: 1; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  98% { transform: scale(.2); opacity: 1; animation-timing-function: steps(1, end); }
  98.1%, 100% { transform: scale(.2); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-wand-sparkles .la-wand-sparkles__wand, .la-wand-sparkles .la-wand-sparkles__fx-tip, .la-wand-sparkles .la-wand-sparkles__left, .la-wand-sparkles .la-wand-sparkles__fx-left, .la-wand-sparkles .la-wand-sparkles__low, .la-wand-sparkles .la-wand-sparkles__fx-low, .la-wand-sparkles .la-wand-sparkles__top, .la-wand-sparkles .la-wand-sparkles__fx-top { animation: none !important; } }
`

export function WandSparklesIcon({ size = 24, animate, className, ...props }: WandSparklesIconProps) {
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
      className={`la-wand-sparkles${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-wand-sparkles__wand">
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
        <path d="m14 7 3 3" />
        <path className="la-wand-sparkles__fx-tip" fill="currentColor" stroke="none" d="m14 7 4.64-4.64a1.21 1.21 0 0 1 1.72 0l1.28 1.28a1.2 1.2 0 0 1 0 1.72L17 10z" />
      </g>
      <g className="la-wand-sparkles__left">
        <path d="M5 6v4" />
        <path d="M7 8H3" />
      </g>
      <g className="la-wand-sparkles__low">
        <path d="M19 14v4" />
        <path d="M21 16h-4" />
      </g>
      <g className="la-wand-sparkles__top">
        <path d="M10 2v2" />
        <path d="M11 3H9" />
      </g>
      <path className="la-wand-sparkles__fx-left" fill="currentColor" stroke="none" d="M5 4.1q0.94 2.96 3.9 3.9q-2.96 0.94 -3.9 3.9q-0.94 -2.96 -3.9 -3.9q2.96 -0.94 3.9 -3.9z" />
      <path className="la-wand-sparkles__fx-low" fill="currentColor" stroke="none" d="M19 12.1q0.94 2.96 3.9 3.9q-2.96 0.94 -3.9 3.9q-0.94 -2.96 -3.9 -3.9q2.96 -0.94 3.9 -3.9z" />
      <path className="la-wand-sparkles__fx-top" fill="currentColor" stroke="none" d="M10 0.3q0.65 2.05 2.7 2.7q-2.05 0.65 -2.7 2.7q-0.65 -2.05 -2.7 -2.7q2.05 -0.65 2.7 -2.7z" />
    </svg>
  )
}

export default WandSparklesIcon
