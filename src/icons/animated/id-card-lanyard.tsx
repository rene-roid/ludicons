import { type SVGProps, useId } from 'react'

export interface IdCardLanyardIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The pass is clipped on: the strap is pulled up out of its slot, comes back down and clicks in, and on the click the
// photo closes in on itself into a solid avatar; then it opens up again.
const css = `
.la-id-card-lanyard .la-id-card-lanyard__fx-solid { opacity: 0; }
.la-id-card-lanyard .la-id-card-lanyard__hollow-body { transform-box: view-box; transform-origin: 12px 22px; }
.la-id-card-lanyard .la-id-card-lanyard__hollow-head { transform-box: view-box; transform-origin: 12px 15px; }
.la-id-card-lanyard:hover .la-id-card-lanyard__strap, .la-id-card-lanyard.la-on .la-id-card-lanyard__strap { animation: la-id-card-lanyard-strap 1s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__slot, .la-id-card-lanyard.la-on .la-id-card-lanyard__slot { animation: la-id-card-lanyard-slot 1s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__fx-solid, .la-id-card-lanyard.la-on .la-id-card-lanyard__fx-solid { animation: la-id-card-lanyard-fx-solid 1s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__hollow-body, .la-id-card-lanyard.la-on .la-id-card-lanyard__hollow-body { animation: la-id-card-lanyard-hollow-body 1s both; }
.la-id-card-lanyard:hover .la-id-card-lanyard__hollow-head, .la-id-card-lanyard.la-on .la-id-card-lanyard__hollow-head { animation: la-id-card-lanyard-hollow-head 1s both; }
@keyframes la-id-card-lanyard-strap {
  0% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  17% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  17.1% { opacity: 0; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .98; animation-timing-function: steps(1, end); }
  21% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: .95; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  35%, 100% { opacity: 1; stroke-dasharray: 1.05 2.2; stroke-dashoffset: 0; }
}
@keyframes la-id-card-lanyard-slot {
  0%, 33% { transform: none; animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  40% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60%, 100% { transform: none; }
}
@keyframes la-id-card-lanyard-fx-solid {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  99% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-id-card-lanyard-hollow-body {
  0%, 30% { transform: scale(0.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  56%, 68% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  93%, 99.9% { transform: scale(0.9); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-id-card-lanyard-hollow-head {
  0%, 36% { transform: scale(0.75); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  62%, 74% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .3, 1); }
  99%, 99.9% { transform: scale(0.75); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-id-card-lanyard .la-id-card-lanyard__strap, .la-id-card-lanyard .la-id-card-lanyard__slot, .la-id-card-lanyard .la-id-card-lanyard__fx-solid, .la-id-card-lanyard .la-id-card-lanyard__hollow-body, .la-id-card-lanyard .la-id-card-lanyard__hollow-head { animation: none !important; } }
`

export function IdCardLanyardIcon({ size = 24, animate, className, ...props }: IdCardLanyardIconProps) {
  const id = `la-id-card-lanyard-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
      className={`la-id-card-lanyard${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-hollow`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g fill="#000" stroke="none">
            <path className="la-id-card-lanyard__hollow-body" d="M16 22a4 4 0 0 0-8 0z" />
            <circle className="la-id-card-lanyard__hollow-head" cx="12" cy="15" r="3" />
          </g>
        </mask>
      </defs>
      <path className="la-id-card-lanyard__slot" d="M13.5 8h-3" />
      <path d="m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
      <path d="M16 22a4 4 0 0 0-8 0" />
      <path className="la-id-card-lanyard__strap" pathLength={1} d="m9 2 3 6" />
      <circle cx="12" cy="15" r="3" />
      <g className="la-id-card-lanyard__fx-solid" mask={`url(#${id}-hollow)`} fill="currentColor" stroke="none">
        <path className="la-id-card-lanyard__fx-solid-body" d="M16 22a4 4 0 0 0-8 0z" />
        <circle className="la-id-card-lanyard__fx-solid-head" cx="12" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default IdCardLanyardIcon
