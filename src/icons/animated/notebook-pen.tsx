import { type SVGProps } from 'react'

export interface NotebookPenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Jotted down: the pen goes to the page and writes one line of handwriting with its nib on the ink all the way;
// the ink dries off from where it began as the pen goes home.
const css = `
.la-notebook-pen .la-notebook-pen__pen { transform-box: view-box; transform-origin: 12.2px 11.9px; }
.la-notebook-pen .la-notebook-pen__fx-line { opacity: 0; }
.la-notebook-pen:hover .la-notebook-pen__pen, .la-notebook-pen.la-on .la-notebook-pen__pen { animation: la-notebook-pen-pen 1.15s both; }
.la-notebook-pen:hover .la-notebook-pen__fx-line, .la-notebook-pen.la-on .la-notebook-pen__fx-line { animation: la-notebook-pen-line 1.15s both; }
@keyframes la-notebook-pen-pen {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: translate(-3.9px, 4.8px) rotate(-16deg); animation-timing-function: linear; }
  19.3% { transform: translate(-3.6px, 3.95px) rotate(-16deg); animation-timing-function: linear; }
  21.6% { transform: translate(-3.27px, 3.19px) rotate(-16deg); animation-timing-function: linear; }
  23.9% { transform: translate(-2.64px, 2.74px) rotate(-16deg); animation-timing-function: linear; }
  26.3% { transform: translate(-2.13px, 3.4px) rotate(-16deg); animation-timing-function: linear; }
  28.6% { transform: translate(-1.8px, 4.18px) rotate(-16deg); animation-timing-function: linear; }
  30.9% { transform: translate(-1.48px, 5.02px) rotate(-16deg); animation-timing-function: linear; }
  33.2% { transform: translate(-1.17px, 5.79px) rotate(-16deg); animation-timing-function: linear; }
  35.5% { transform: translate(-0.73px, 6.51px) rotate(-16deg); animation-timing-function: linear; }
  37.8% { transform: translate(-0.01px, 6.39px) rotate(-16deg); animation-timing-function: linear; }
  40.1% { transform: translate(0.41px, 5.64px) rotate(-16deg); animation-timing-function: linear; }
  42.4% { transform: translate(0.74px, 4.87px) rotate(-16deg); animation-timing-function: linear; }
  44.8% { transform: translate(1.09px, 4.08px) rotate(-16deg); animation-timing-function: linear; }
  47.1% { transform: translate(1.53px, 3.36px) rotate(-16deg); animation-timing-function: linear; }
  49.4% { transform: translate(2.26px, 3.33px) rotate(-16deg); animation-timing-function: linear; }
  51.7% { transform: translate(2.73px, 4.05px) rotate(-16deg); animation-timing-function: linear; }
  54%, 59% { transform: translate(3.1px, 4.8px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-notebook-pen-line {
  0% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 1.03; animation-timing-function: steps(1, end); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.99; animation-timing-function: linear; }
  54% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0.05; animation-timing-function: linear; }
  59% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  91% { opacity: 1; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -0.98; animation-timing-function: steps(1, end); }
  91.1%, 100% { opacity: 0; stroke-dasharray: 1.05 2.1; stroke-dashoffset: -1.03; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-pen .la-notebook-pen__pen, .la-notebook-pen .la-notebook-pen__fx-line { animation: none !important; } }
`

export function NotebookPenIcon({ size = 24, animate, className, ...props }: NotebookPenIconProps) {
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
      className={`la-notebook-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" />
      <path d="M2 6h4" />
      <path d="M2 10h4" />
      <path d="M2 14h4" />
      <path d="M2 18h4" />
      <path className="la-notebook-pen__fx-line" pathLength={1} strokeWidth={1.8} d="M8.3 16.7C8.4 16.45 8.69 15.53 8.88 15.18C9.08 14.83 9.27 14.6 9.47 14.61C9.66 14.62 9.86 14.91 10.05 15.26C10.24 15.61 10.44 16.23 10.63 16.7C10.83 17.17 11.02 17.75 11.22 18.06C11.41 18.37 11.61 18.58 11.8 18.57C11.99 18.56 12.19 18.3 12.38 17.98C12.58 17.67 12.77 17.11 12.97 16.7C13.16 16.29 13.36 15.77 13.55 15.49C13.74 15.22 13.94 15.04 14.13 15.05C14.33 15.06 14.52 15.3 14.72 15.57C14.91 15.85 15.2 16.51 15.3 16.7" />
      <path className="la-notebook-pen__pen" d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
    </svg>
  )
}

export default NotebookPenIcon
