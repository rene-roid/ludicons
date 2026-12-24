import { type SVGProps, useId } from 'react'

export interface CanSodaIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The can fills up with soda from the bottom, bubbles rise through it, and it is drunk down to the last drop.
const css = `
.la-can-soda .la-can-soda__fx-soda { opacity: 0; }
.la-can-soda .la-can-soda__fx-bubble-1, .la-can-soda .la-can-soda__fx-bubble-2, .la-can-soda .la-can-soda__fx-bubble-3 { opacity: 0; }
.la-can-soda:hover .la-can-soda__level, .la-can-soda.la-on .la-can-soda__level { animation: la-can-soda-level 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-soda, .la-can-soda.la-on .la-can-soda__fx-soda { animation: la-can-soda-fx-soda 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-bubble-1, .la-can-soda.la-on .la-can-soda__fx-bubble-1 { animation: la-can-soda-fx-bubble-1 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-bubble-2, .la-can-soda.la-on .la-can-soda__fx-bubble-2 { animation: la-can-soda-fx-bubble-2 1.1s both; }
.la-can-soda:hover .la-can-soda__fx-bubble-3, .la-can-soda.la-on .la-can-soda__fx-bubble-3 { animation: la-can-soda-fx-bubble-3 1.1s both; }
@keyframes la-can-soda-level {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  34.55%, 60% { transform: translateY(-21px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  96.36%, 100% { transform: none; }
}
@keyframes la-can-soda-fx-soda {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  96.82%, 100% { opacity: 0; }
}
@keyframes la-can-soda-fx-bubble-1 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  24.55% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  54.55% { opacity: 1; transform: translateY(-5.2px); animation-timing-function: steps(1, end); }
  54.64%, 100% { opacity: 0; transform: none; }
}
@keyframes la-can-soda-fx-bubble-2 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  32.73% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  62.73% { opacity: 1; transform: translateY(-5.2px); animation-timing-function: steps(1, end); }
  62.82%, 100% { opacity: 0; transform: none; }
}
@keyframes la-can-soda-fx-bubble-3 {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40.91% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  70.91% { opacity: 1; transform: translateY(-5.2px); animation-timing-function: steps(1, end); }
  71%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-can-soda .la-can-soda__level, .la-can-soda .la-can-soda__fx-soda, .la-can-soda .la-can-soda__fx-bubble-1, .la-can-soda .la-can-soda__fx-bubble-2, .la-can-soda .la-can-soda__fx-bubble-3 { animation: none !important; } }
`

export function CanSodaIcon({ size = 24, animate, className, ...props }: CanSodaIconProps) {
  const id = `la-can-soda-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-can-soda${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-can`}>
          <path d="M7 2 5.336 4.496A2 2 0 0 0 5 5.606v12.788a2 2 0 0 0 .336 1.11L7 22h10l1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2z" />
        </clipPath>
        <mask id={`${id}-soda`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" d="M5 17h14M5 7h14" />
          <circle className="la-can-soda__fx-bubble-1" cx="9.4" cy="14.6" r="1.1" fill="#000" stroke="none" />
          <circle className="la-can-soda__fx-bubble-2" cx="14.8" cy="14.6" r="1.1" fill="#000" stroke="none" />
          <circle className="la-can-soda__fx-bubble-3" cx="12" cy="14.6" r="1.1" fill="#000" stroke="none" />
        </mask>
        <mask id={`${id}-dry`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path className="la-can-soda__level" fill="#000" stroke="none" d="M0 22h24v24H0z" />
        </mask>
      </defs>
      <path d="m17 22 1.664-2.496a2 2 0 0 0 .336-1.11V5.606a2 2 0 0 0-.336-1.11L17 2" />
      <path d="M18 22H6" />
      <path d="M18 2H6" />
      <g mask={`url(#${id}-dry)`}>
        <path d="M5 17h14" />
        <path d="M5 7h14" />
      </g>
      <path d="m7 22-1.664-2.496A2 2 0 0 1 5 18.394V5.606a2 2 0 0 1 .336-1.11L7 2" />
      <g mask={`url(#${id}-soda)`}>
        <g clipPath={`url(#${id}-can)`}>
          <g className="la-can-soda__fx-soda">
            <path className="la-can-soda__level la-can-soda__fx-soda-level" fill="currentColor" stroke="none" d="M0 22h24v24H0z" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default CanSodaIcon
