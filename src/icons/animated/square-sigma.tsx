import type { SVGProps } from 'react'

export interface SquareSigmaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Adding up: the sum moves over to make room, and three balls roll in through the wall one after another into its open side, each one
// making the ball in its mouth a size bigger; then the total is swallowed whole and the sign goes back to the middle.
const css = `
.la-square-sigma .la-square-sigma__fx-ball { opacity: 0; }
.la-square-sigma .la-square-sigma__fx-sum { opacity: 0; transform-box: view-box; transform-origin: 14px 12px; }
.la-square-sigma:hover .la-square-sigma__sign, .la-square-sigma.la-on .la-square-sigma__sign { animation: la-square-sigma-sign 1.18s both; }
.la-square-sigma:hover .la-square-sigma__fx-ball, .la-square-sigma.la-on .la-square-sigma__fx-ball { animation: la-square-sigma-ball 1.18s both; }
.la-square-sigma:hover .la-square-sigma__fx-sum, .la-square-sigma.la-on .la-square-sigma__fx-sum { animation: la-square-sigma-sum 1.18s both; }
@keyframes la-square-sigma-sign {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.02%, 22.03% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  26.27% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.36%, 38.14% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.37% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  47.46%, 54.24% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  58.47% { transform: translateX(-3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.56%, 72.88% { transform: translateX(-2.6px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92.37%, 100% { transform: none; }
}
@keyframes la-square-sigma-ball {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  11.02% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22.03% { opacity: 1; transform: translateX(-6.4px); animation-timing-function: steps(1, end); }
  22.12% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  27.12% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  38.14% { opacity: 1; transform: translateX(-6.4px); animation-timing-function: steps(1, end); }
  38.22% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  43.22% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  54.24% { opacity: 1; transform: translateX(-6.4px); animation-timing-function: steps(1, end); }
  54.32%, 100% { opacity: 0; transform: none; }
}
@keyframes la-square-sigma-sum {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  22.03% { opacity: 1; transform: scale(0.35); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.12% { opacity: 1; transform: scale(0.5); animation-timing-function: steps(1, end); }
  38.14% { opacity: 1; transform: scale(0.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  43.22% { opacity: 1; transform: scale(0.75); animation-timing-function: steps(1, end); }
  54.24% { opacity: 1; transform: scale(0.85); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.32% { opacity: 1; transform: scale(1); animation-timing-function: steps(1, end); }
  66.95% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  73.73% { opacity: 1; transform: translateX(-3.6px) scale(.3); animation-timing-function: steps(1, end); }
  73.81%, 100% { opacity: 0; transform: translateX(-3.6px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-square-sigma .la-square-sigma__sign, .la-square-sigma .la-square-sigma__fx-ball, .la-square-sigma .la-square-sigma__fx-sum { animation: none !important; } }
`

export function SquareSigmaIcon({ size = 24, animate, className, ...props }: SquareSigmaIconProps) {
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
      className={`la-square-sigma${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-square-sigma__sign" d="M15 9a1 1 0 0 0-.999-1H9.499a.5.5 0 0 0-.416.777l1.774 2.67a1 1 0 0 1 0 1.107l-1.774 2.67a.5.5 0 0 0 .416.776h4.602a.9.9 0 0 0 .9-.9" />
      <circle className="la-square-sigma__fx-sum" cx="14" cy="12" r="2.4" fill="currentColor" stroke="none" />
      <circle className="la-square-sigma__fx-ball" cx="20.2" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <rect width="18" height="18" x="3" y="3" rx="2" />
    </svg>
  )
}

export default SquareSigmaIcon
