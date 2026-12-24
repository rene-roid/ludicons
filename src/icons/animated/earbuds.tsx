import { type SVGProps, useId } from 'react'

export interface EarbudsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Left, right: sound fills the left bud from its stem up and leaves its tip in two waves, then the right one, and both
// run clear again.
const css = `
.la-earbuds { overflow: visible; }
.la-earbuds .la-earbuds__fx-ink-l, .la-earbuds .la-earbuds__fx-ink-r, .la-earbuds .la-earbuds__fx-bud, .la-earbuds .la-earbuds__fx-near-l, .la-earbuds .la-earbuds__fx-far-l, .la-earbuds .la-earbuds__fx-near-r, .la-earbuds .la-earbuds__fx-far-r { opacity: 0; }
.la-earbuds:hover .la-earbuds__fx-bud, .la-earbuds.la-on .la-earbuds__fx-bud { animation: la-earbuds-fx-bud 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-ink-l, .la-earbuds.la-on .la-earbuds__fx-ink-l { animation: la-earbuds-fx-ink-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-ink-r, .la-earbuds.la-on .la-earbuds__fx-ink-r { animation: la-earbuds-fx-ink-r 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-near-l, .la-earbuds.la-on .la-earbuds__fx-near-l { animation: la-earbuds-fx-near-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-far-l, .la-earbuds.la-on .la-earbuds__fx-far-l { animation: la-earbuds-fx-far-l 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-near-r, .la-earbuds.la-on .la-earbuds__fx-near-r { animation: la-earbuds-fx-near-r 1.15s both; }
.la-earbuds:hover .la-earbuds__fx-far-r, .la-earbuds.la-on .la-earbuds__fx-far-r { animation: la-earbuds-fx-far-r 1.15s both; }
@keyframes la-earbuds-fx-bud {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  97.39%, 100% { opacity: 0; }
}
@keyframes la-earbuds-fx-ink-l {
  0% { opacity: 0; transform: translateY(21px); animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20%, 66.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91% { opacity: 1; transform: translateY(21px); animation-timing-function: steps(1, end); }
  94%, 100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-earbuds-fx-ink-r {
  0% { opacity: 0; transform: translateY(21px); animation-timing-function: steps(1, end); }
  17.39% { opacity: 1; transform: translateY(21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.39%, 71.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.52% { opacity: 1; transform: translateY(21px); animation-timing-function: steps(1, end); }
  96.61%, 100% { opacity: 0; transform: translateY(21px); }
}
@keyframes la-earbuds-fx-near-l {
  0%, 16.52% { opacity: 0; transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  25.22%, 48.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-fx-far-l {
  0%, 23.48% { opacity: 0; transform: translateX(1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  32.17%, 55.65% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.48%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-fx-near-r {
  0%, 33.91% { opacity: 0; transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  42.61%, 59.13% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.96%, 100% { opacity: 0; transform: none; }
}
@keyframes la-earbuds-fx-far-r {
  0%, 40.87% { opacity: 0; transform: translateX(-1.5px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  49.57%, 66.09% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  73.91%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-earbuds .la-earbuds__fx-bud, .la-earbuds .la-earbuds__fx-ink-l, .la-earbuds .la-earbuds__fx-ink-r, .la-earbuds .la-earbuds__fx-near-l, .la-earbuds .la-earbuds__fx-far-l, .la-earbuds .la-earbuds__fx-near-r, .la-earbuds .la-earbuds__fx-far-r { animation: none !important; } }
`

export function EarbudsIcon({ size = 24, animate, className, ...props }: EarbudsIconProps) {
  const id = `la-earbuds-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-earbuds${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-left`}><path className="la-earbuds__fx-ink-l" d="M0 0h11.5v23H0z" /></clipPath>
        <clipPath id={`${id}-right`}><path className="la-earbuds__fx-ink-r" d="M12.5 0H24v23H12.5z" /></clipPath>
      </defs>
      <path d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" />
      <path d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" />
      <g clipPath={`url(#${id}-left)`}><path className="la-earbuds__fx-bud" fill="currentColor" d="M6 3a4 4 0 0 1 4 4v12a2 2 0 0 1-4 0v-8a5 5 0 0 1-3.75-1.693A1 1 0 0 1 2 8.646V5.354a1 1 0 0 1 .25-.661A5 5 0 0 1 6 3" /></g>
      <g clipPath={`url(#${id}-right)`}><path className="la-earbuds__fx-bud" fill="currentColor" d="M18 3a4 4 90 0 0-4 4v12a2 2 90 0 0 4 0v-8a5 5 90 0 0 3.75-1.693 1 1 90 0 0 .25-.661V5.354a1 1 90 0 0-.25-.661A5 5 90 0 0 18 3" /></g>
      <path className="la-earbuds__fx-near-l" d="M-.9 4.2a5 5 0 0 0 0 5.6" />
      <path className="la-earbuds__fx-far-l" d="M-3.9 2.6a8 8 0 0 0 0 8.8" />
      <path className="la-earbuds__fx-near-r" d="M24.9 4.2a5 5 0 0 1 0 5.6" />
      <path className="la-earbuds__fx-far-r" d="M27.9 2.6a8 8 0 0 1 0 8.8" />
    </svg>
  )
}

export default EarbudsIcon
