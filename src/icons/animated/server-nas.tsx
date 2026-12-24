import { type SVGProps, useId } from 'react'

export interface ServerNasIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Hot swap: the middle drive is pulled up out of its bay and a thick new one drops in with a thud; the copy spreads
// out from it until the whole box runs solid, lights and drives shining white, and then it settles down.
const css = `
.la-server-nas { overflow: visible; }
.la-server-nas__fx-new { opacity: 0; }
.la-server-nas__fx-flood { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-server-nas:hover .la-server-nas__box, .la-server-nas.la-on .la-server-nas__box { animation: la-server-nas-box 1.2s both; }
.la-server-nas:hover .la-server-nas__pull, .la-server-nas.la-on .la-server-nas__pull { animation: la-server-nas-pull 1.2s both; }
.la-server-nas:hover .la-server-nas__fx-new, .la-server-nas.la-on .la-server-nas__fx-new { animation: la-server-nas-new 1.2s both; }
.la-server-nas:hover .la-server-nas__slot, .la-server-nas.la-on .la-server-nas__slot { animation: la-server-nas-slot 1.2s both; }
.la-server-nas:hover .la-server-nas__fx-flood, .la-server-nas.la-on .la-server-nas__fx-flood { animation: la-server-nas-flood 1.2s both; }
.la-server-nas:hover .la-server-nas__drain, .la-server-nas.la-on .la-server-nas__drain { animation: la-server-nas-drain 1.2s both; }
.la-server-nas:hover .la-server-nas__l1, .la-server-nas.la-on .la-server-nas__l1 { animation: la-server-nas-l1 1.2s both; }
.la-server-nas:hover .la-server-nas__l2, .la-server-nas.la-on .la-server-nas__l2 { animation: la-server-nas-l2 1.2s both; }
.la-server-nas:hover .la-server-nas__real, .la-server-nas.la-on .la-server-nas__real { animation: la-server-nas-real 1.2s both; }
@keyframes la-server-nas-box {
  0% { transform: none; animation-timing-function: steps(1, end); }
  48% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-server-nas-pull {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  5% { opacity: 1; transform: translateY(1px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { opacity: 1; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  22.1% { opacity: 0; transform: translateY(-17px); animation-timing-function: steps(1, end); }
  48% { opacity: 1; transform: none; }
  100% { opacity: 1; transform: none; }
}
@keyframes la-server-nas-new {
  0% { opacity: 0; transform: translateY(-19px); animation-timing-function: steps(1, end); }
  30% { opacity: 1; transform: translateY(-19px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  50% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-server-nas-slot {
  0% { transform: none; animation-timing-function: steps(1, end); }
  5% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  22% { transform: translateY(-17px); animation-timing-function: steps(1, end); }
  30% { transform: translateY(-19px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  48% { transform: none; }
  100% { transform: none; }
}
@keyframes la-server-nas-flood {
  0% { opacity: 0; transform: scaleX(.45); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scaleX(.45); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  62% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  94% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-server-nas-drain {
  0% { transform: none; animation-timing-function: steps(1, end); }
  78% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94% { transform: translateY(18px); animation-timing-function: steps(1, end); }
  95%, 100% { transform: none; }
}
@keyframes la-server-nas-l1 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  6% { opacity: 0; animation-timing-function: steps(1, end); }
  14% { opacity: 1; animation-timing-function: steps(1, end); }
  22% { opacity: 0; animation-timing-function: steps(1, end); }
  30% { opacity: 1; animation-timing-function: steps(1, end); }
  38% { opacity: 0; animation-timing-function: steps(1, end); }
  48% { opacity: 1; animation-timing-function: steps(1, end); }
  62% { opacity: 0; animation-timing-function: steps(1, end); }
  68% { opacity: 1; animation-timing-function: steps(1, end); }
  74% { opacity: 0; animation-timing-function: steps(1, end); }
  80% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-nas-l2 {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  56% { opacity: 0; animation-timing-function: steps(1, end); }
  62% { opacity: 1; animation-timing-function: steps(1, end); }
  68% { opacity: 0; animation-timing-function: steps(1, end); }
  74% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-server-nas-real {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  50% { opacity: 0; animation-timing-function: steps(1, end); }
  83.8% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-server-nas .la-server-nas__box, .la-server-nas .la-server-nas__pull, .la-server-nas .la-server-nas__fx-new, .la-server-nas .la-server-nas__slot, .la-server-nas .la-server-nas__fx-flood, .la-server-nas .la-server-nas__drain, .la-server-nas .la-server-nas__l1, .la-server-nas .la-server-nas__l2, .la-server-nas .la-server-nas__real { animation: none !important; } }
`

export function ServerNasIcon({ size = 24, animate, className, ...props }: ServerNasIconProps) {
  const id = `la-server-nas-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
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
      className={`la-server-nas${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-bay`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-server-nas__slot" d="M14 16V8" stroke="#000" strokeWidth={6} />
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path d="M10 16V8M14 16V8M18 16V8" stroke="#000" />
          <circle className="la-server-nas__l1" cx="6" cy="12" r="1.2" fill="#000" stroke="none" />
          <circle className="la-server-nas__l2" cx="6" cy="16" r="1.2" fill="#000" stroke="none" />
        </mask>
        <clipPath id={`${id}-level`}><rect className="la-server-nas__drain" x="1" y="3" width="22" height="18" /></clipPath>
        <clipPath id={`${id}-case`}><rect x="1" y="3" width="22" height="18" rx="3" /></clipPath>
      </defs>
      <g className="la-server-nas__box">
        <g mask={`url(#${id}-bay)`}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </g>
        <g className="la-server-nas__real">
          <path d="M10 16V8" />
          <path className="la-server-nas__pull" d="M14 16V8" />
          <path d="M18 16V8" />
          <path className="la-server-nas__l1" d="M6 12h.01" />
          <path className="la-server-nas__l2" d="M6 16h.01" />
        </g>
        <path className="la-server-nas__fx-new" strokeWidth={3.2} d="M14 16V8" />
        <g mask={`url(#${id}-face)`}>
          <g clipPath={`url(#${id}-case)`}>
            <g clipPath={`url(#${id}-level)`}>
              <path className="la-server-nas__fx-flood" fill="currentColor" stroke="none" d="M1 3h26v18H1z" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default ServerNasIcon
