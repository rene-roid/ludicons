import { type SVGProps, useId } from 'react'

export interface WorkflowIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Step by step: the first step runs and is ticked off, which sets the job free; it drops down the line, round the corner and
// into the next step, which takes the push, lights up with it and gets its tick too: done.
// The ticks are cut out of the solid steps by a mask.
const css = `
.la-workflow .la-workflow__fx-step-a, .la-workflow .la-workflow__fx-step-b { transform-box: fill-box; transform-origin: center; }
.la-workflow .la-workflow__fx-job { offset-path: path('M7 7V15A2 2 0 0 0 9 17H17'); offset-rotate: 0deg; }
.la-workflow .la-workflow__fx-step-a, .la-workflow .la-workflow__fx-job, .la-workflow .la-workflow__fx-step-b { opacity: 0; }
.la-workflow:hover .la-workflow__fx-step-a, .la-workflow.la-on .la-workflow__fx-step-a { animation: la-workflow-run-a 1.2s both; }
.la-workflow:hover .la-workflow__tick-a, .la-workflow.la-on .la-workflow__tick-a { animation: la-workflow-tick-a 1.2s both; }
.la-workflow:hover .la-workflow__fx-job, .la-workflow.la-on .la-workflow__fx-job { animation: la-workflow-job 1.2s both; }
.la-workflow:hover .la-workflow__second, .la-workflow.la-on .la-workflow__second { animation: la-workflow-push 1.2s both; }
.la-workflow:hover .la-workflow__fx-step-b, .la-workflow.la-on .la-workflow__fx-step-b { animation: la-workflow-run-b 1.2s both; }
.la-workflow:hover .la-workflow__tick-b, .la-workflow.la-on .la-workflow__tick-b { animation: la-workflow-tick-b 1.2s both; }
@keyframes la-workflow-run-a {
  0% { opacity: 0; transform: scale(.75); animation-timing-function: steps(1, end); }
  .83% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  8.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  76.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85.83% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  85.92%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-workflow-tick-a {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  10% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.17%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@keyframes la-workflow-job {
  0% { opacity: 0; offset-distance: 20%; animation-timing-function: steps(1, end); }
  27.5% { opacity: 1; offset-distance: 20%; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  47.5% { opacity: 1; offset-distance: 92%; animation-timing-function: steps(1, end); }
  49.17%, 100% { opacity: 0; offset-distance: 92%; }
}
@keyframes la-workflow-push {
  0%, 45.83% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  51.67% { transform: translate(1.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-workflow-run-b {
  0% { opacity: 0; transform: scale(.75); animation-timing-function: steps(1, end); }
  45.83% { opacity: 1; transform: scale(.75); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: linear; }
  86.67% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.83% { opacity: 1; transform: scale(.1); animation-timing-function: steps(1, end); }
  95.92%, 100% { opacity: 0; transform: scale(.1); }
}
@keyframes la-workflow-tick-b {
  0% { opacity: 0; stroke-dasharray: .1 2; animation-timing-function: steps(1, end); }
  55% { opacity: 1; stroke-dasharray: .1 2; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  69.17%, 100% { opacity: 1; stroke-dasharray: 1.05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-workflow .la-workflow__fx-step-a, .la-workflow .la-workflow__tick-a, .la-workflow .la-workflow__fx-job, .la-workflow .la-workflow__second, .la-workflow .la-workflow__fx-step-b, .la-workflow .la-workflow__tick-b { animation: none !important; } }
`

export function WorkflowIcon({ size = 24, animate, className, ...props }: WorkflowIconProps) {
  const id = `la-workflow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-workflow${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-ticks`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36H-6z" />
          <g stroke="#000" strokeWidth={1.9}>
            <path className="la-workflow__tick-a" pathLength={1} d="m4.6 7.2 1.7 1.7 3.2-3.6" />
            <path className="la-workflow__tick-b" pathLength={1} d="m14.6 17.2 1.7 1.7 3.2-3.6" />
          </g>
        </mask>
      </defs>
      <rect width="8" height="8" x="3" y="3" rx="2" />
      <path d="M7 11v4a2 2 0 0 0 2 2h4" />
      <circle className="la-workflow__fx-job" r="2.5" fill="currentColor" stroke="none" />
      <g className="la-workflow__second">
        <rect width="8" height="8" x="13" y="13" rx="2" />
      </g>
      <g mask={`url(#${id}-ticks)`} fill="currentColor">
        <rect className="la-workflow__fx-step-a" width="8" height="8" x="3" y="3" rx="2" />
        <g className="la-workflow__second">
          <rect className="la-workflow__fx-step-b" width="8" height="8" x="13" y="13" rx="2" />
        </g>
      </g>
    </svg>
  )
}

export default WorkflowIcon
