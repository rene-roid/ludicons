import { useId, type SVGProps } from 'react'

export interface FileCogIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Installed: the cog rolls out of its corner into the middle of the page, the page closes up behind it, and with that it is
// a machine: the cog turns solid and runs round in three hard clicks; then the page opens and it rolls back to its corner.
const css = `
.la-file-cog__cog { transform-box: view-box; transform-origin: 7px 18px; }
.la-file-cog__fx-hub { transform-box: view-box; transform-origin: 7px 18px; transform: scale(0); }
.la-file-cog__fx-seam { opacity: 0; }
.la-file-cog:hover .la-file-cog__cog, .la-file-cog.la-on .la-file-cog__cog { animation: la-file-cog-roll 1.2s both; }
.la-file-cog:hover .la-file-cog__wheel, .la-file-cog.la-on .la-file-cog__wheel { animation: la-file-cog-ink 1.2s both; }
.la-file-cog:hover .la-file-cog__fx-hub, .la-file-cog.la-on .la-file-cog__fx-hub { animation: la-file-cog-hub 1.2s both; }
.la-file-cog:hover .la-file-cog__fx-seam, .la-file-cog.la-on .la-file-cog__fx-seam { animation: la-file-cog-seam 1.2s both; }
@keyframes la-file-cog-roll {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  24%, 32% { transform: translate(5px, -3.2px) rotate(90deg) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42%, 44% { transform: translate(5px, -3.2px) rotate(210deg) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 56% { transform: translate(5px, -3.2px) rotate(330deg) scale(1.1); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 70% { transform: translate(5px, -3.2px) rotate(450deg) scale(1.1); animation-timing-function: cubic-bezier(.5, 0, .3, 1); }
  95%, 99.9% { transform: rotate(360deg); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-file-cog-ink {
  0%, 32% { fill: transparent; animation-timing-function: steps(1, end); }
  32.1%, 68% { fill: currentColor; animation-timing-function: linear; }
  74%, 100% { fill: transparent; }
}
@keyframes la-file-cog-hub {
  0%, 32% { transform: scale(0); animation-timing-function: steps(1, end); }
  32.1%, 73.9% { transform: none; animation-timing-function: steps(1, end); }
  74%, 100% { transform: scale(0); }
}
@keyframes la-file-cog-seam {
  0%, 18% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  18.1% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  32%, 68% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; animation-timing-function: ease-in-out; }
  80% { opacity: 1; stroke-dasharray: .02 2; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  80.1%, 100% { opacity: 0; stroke-dasharray: .02 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-cog .la-file-cog__cog, .la-file-cog .la-file-cog__wheel, .la-file-cog .la-file-cog__fx-hub, .la-file-cog .la-file-cog__fx-seam { animation: none !important; } }
`

export function FileCogIcon({ size = 24, animate, className, ...props }: FileCogIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-cog${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-cog-hub-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <circle className="la-file-cog__fx-hub" cx="7" cy="18" r="1.3" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
      <path d="M20 8v12a2 2 0 0 1-2 2h-4.182" />
      <path d="M4 10.592V4a2 2 0 0 1 2-2h8" />
      <path className="la-file-cog__fx-seam" pathLength={1} d="M13.818 22H6a2 2 0 0 1-2-2v-9.408" />
      <g className="la-file-cog__cog">
        <g mask={`url(#la-file-cog-hub-${id})`}>
          <circle className="la-file-cog__wheel" cx="7" cy="18" r="3" />
        </g>
        <path d="m3.305 19.53.923-.382" />
        <path d="m4.228 16.852-.924-.383" />
        <path d="m5.852 15.228-.383-.923" />
        <path d="m5.852 20.772-.383.924" />
        <path d="m8.148 15.228.383-.923" />
        <path d="m8.53 21.696-.382-.924" />
        <path d="m9.773 16.852.922-.383" />
        <path d="m9.773 19.148.922.383" />
      </g>
    </svg>
  )
}

export default FileCogIcon
