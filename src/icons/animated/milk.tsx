import { useId, type SVGProps } from 'react'

export interface MilkIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Filled and drunk: milk is poured in through the neck and rises to the shoulders, then it is drunk in two gulps,
// fat air bubbles glugging up through it, down to the line it stands at.
const css = `
.la-milk { overflow: visible; }
.la-milk .la-milk__fx-milk { opacity: 0; }
.la-milk .la-milk__fx-stream { opacity: 0; }
.la-milk .la-milk__fx-bubble-a { opacity: 0; }
.la-milk .la-milk__fx-bubble-b { opacity: 0; }
.la-milk:hover .la-milk__line, .la-milk.la-on .la-milk__line { animation: la-milk-line 1.2s both; }
.la-milk:hover .la-milk__fx-milk, .la-milk.la-on .la-milk__fx-milk { animation: la-milk-milk 1.2s both; }
.la-milk:hover .la-milk__fx-stream, .la-milk.la-on .la-milk__fx-stream { animation: la-milk-stream 1.2s both; }
.la-milk:hover .la-milk__fx-bubble-a, .la-milk.la-on .la-milk__fx-bubble-a { animation: la-milk-bubble-a 1.2s both; }
.la-milk:hover .la-milk__fx-bubble-b, .la-milk.la-on .la-milk__fx-bubble-b { animation: la-milk-bubble-b 1.2s both; }
@keyframes la-milk-line {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  14% { opacity: 0; animation-timing-function: steps(1, end); }
  83%, 100% { opacity: 1; }
}
@keyframes la-milk-milk {
  0% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  7% { opacity: 1; transform: translateY(8px); animation-timing-function: linear; }
  14% { opacity: 1; transform: none; animation-timing-function: linear; }
  34% { opacity: 1; transform: translateY(-8.4px); animation-timing-function: steps(1, end); }
  46% { opacity: 1; transform: translateY(-8.4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  59% { opacity: 1; transform: translateY(-4.4px); animation-timing-function: steps(1, end); }
  62% { opacity: 1; transform: translateY(-4.4px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  76% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  83% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .6, 1); }
  92% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  92.1%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-milk-stream {
  0% { opacity: 0; stroke-dasharray: 2 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  1% { opacity: 1; stroke-dasharray: 2 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  8% { opacity: 1; stroke-dasharray: 23 40; stroke-dashoffset: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; stroke-dasharray: 23 40; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  33% { opacity: 1; stroke-dasharray: 23 40; stroke-dashoffset: -21; animation-timing-function: steps(1, end); }
  33.1%, 100% { opacity: 0; stroke-dasharray: 23 40; stroke-dashoffset: -21; }
}
@keyframes la-milk-bubble-a {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  59% { opacity: 1; transform: translate(1px, -8.5px); animation-timing-function: steps(1, end); }
  59.1%, 100% { opacity: 0; transform: translate(1px, -8.5px); }
}
@keyframes la-milk-bubble-b {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  60% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .7, .7); }
  75% { opacity: 1; transform: translate(-1px, -8.5px); animation-timing-function: steps(1, end); }
  75.1%, 100% { opacity: 0; transform: translate(-1px, -8.5px); }
}
@media (prefers-reduced-motion: reduce) { .la-milk .la-milk__line, .la-milk .la-milk__fx-milk, .la-milk .la-milk__fx-stream, .la-milk .la-milk__fx-bubble-a, .la-milk .la-milk__fx-bubble-b { animation: none !important; } }
`

export function MilkIcon({ size = 24, animate, className, ...props }: MilkIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const glass = `la-milk-glass-${id}`
  const air = `la-milk-air-${id}`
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
      className={`la-milk${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={glass}>
          <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2z" />
        </clipPath>
        <mask id={air} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <circle className="la-milk__fx-bubble-a" cx="11" cy="19" r="1.7" fill="#000" stroke="none" />
          <circle className="la-milk__fx-bubble-b" cx="13.5" cy="19.5" r="1.7" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${air})`}>
        <g clipPath={`url(#${glass})`}>
          <path className="la-milk__fx-milk" fill="currentColor" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0v18H7z" />
        </g>
      </g>
      <path className="la-milk__fx-stream" d="M12-3v23" />
      <path d="M8 2h8" />
      <path d="M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" />
      <path className="la-milk__line" d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
    </svg>
  )
}

export default MilkIcon
