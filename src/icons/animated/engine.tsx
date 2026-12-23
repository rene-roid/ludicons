import { type SVGProps, useId } from 'react'

export interface EngineIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Started up: the block goes solid and three pistons light up inside it, pumping up and down in firing order, slowly
// at first and then racing, the cap on top hopping, the fan spinning and smoke puffing out.
const css = `
.la-engine .la-engine__fx-block, .la-engine .la-engine__fx-puff1, .la-engine .la-engine__fx-puff2 { opacity: 0; }
.la-engine .la-engine__fan { transform-box: view-box; transform-origin: 2px 13px; }
.la-engine .la-engine__fx-puff1 { transform-box: fill-box; transform-origin: center; }
.la-engine .la-engine__fx-puff2 { transform-box: fill-box; transform-origin: center; }
.la-engine:hover .la-engine__cap, .la-engine.la-on .la-engine__cap { animation: la-engine-cap 1.15s both; }
.la-engine:hover .la-engine__fan, .la-engine.la-on .la-engine__fan { animation: la-engine-fan 1.15s both; }
.la-engine:hover .la-engine__p1, .la-engine.la-on .la-engine__p1 { animation: la-engine-p1 1.15s both; }
.la-engine:hover .la-engine__p2, .la-engine.la-on .la-engine__p2 { animation: la-engine-p2 1.15s both; }
.la-engine:hover .la-engine__p3, .la-engine.la-on .la-engine__p3 { animation: la-engine-p3 1.15s both; }
.la-engine:hover .la-engine__fx-block, .la-engine.la-on .la-engine__fx-block { animation: la-engine-fx-block-show 1.15s steps(1, end) both; }
.la-engine:hover .la-engine__fx-puff1, .la-engine.la-on .la-engine__fx-puff1 { animation: la-engine-fx-puff1-show 1.15s steps(1, end) both, la-engine-fx-puff1 1.15s both; }
.la-engine:hover .la-engine__fx-puff2, .la-engine.la-on .la-engine__fx-puff2 { animation: la-engine-fx-puff2-show 1.15s steps(1, end) both, la-engine-fx-puff2 1.15s both; }
@keyframes la-engine-cap {
  0% { transform: none; }
  23.48% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.7% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.39% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.74% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.57% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.91% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.74% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.09% { transform: translateY(-1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  76.52% { transform: none; }
  100% { transform: none; }
}
@keyframes la-engine-fan {
  0% { transform: none; }
  10.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.17% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.96% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.61% { transform: scaleY(.2); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  86.96% { transform: none; }
  100% { transform: none; }
}
@keyframes la-engine-p1 {
  0% { transform: none; }
  10.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.17% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.96% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.61% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-engine-p2 {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4.35% { transform: translateY(2.3px); }
  10.43% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.57% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.96% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.61% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.04% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-engine-p3 {
  0% { transform: none; }
  10.43% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  23.48% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.91% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.17% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  49.57% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.96% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  64.35% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.61% { transform: translateY(2.3px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  83.04% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.65% { transform: none; }
  100% { transform: none; }
}
@keyframes la-engine-fx-block-show {
  0% { opacity: 0; }
  4.35% { opacity: 1; }
  91.3% { opacity: 0; }
}
@keyframes la-engine-fx-puff1-show {
  0% { opacity: 0; }
  33.91% { opacity: 1; }
  64.35% { opacity: 0; }
}
@keyframes la-engine-fx-puff1 {
  0% { transform: translate(-1.5px, 2px) scale(.4); }
  33.91% { transform: translate(-1.5px, 2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  48.7% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64.35% { transform: translate(.3px, -1px) scale(.3); }
  100% { transform: translate(.3px, -1px) scale(.3); }
}
@keyframes la-engine-fx-puff2-show {
  0% { opacity: 0; }
  64.35% { opacity: 1; }
  93.91% { opacity: 0; }
}
@keyframes la-engine-fx-puff2 {
  0% { transform: translate(-1.5px, 2px) scale(.4); }
  64.35% { transform: translate(-1.5px, 2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.26% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  93.91% { transform: translate(.3px, -1px) scale(.3); }
  100% { transform: translate(.3px, -1px) scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-engine .la-engine__cap, .la-engine .la-engine__fan, .la-engine .la-engine__p1, .la-engine .la-engine__p2, .la-engine .la-engine__p3, .la-engine .la-engine__fx-block, .la-engine .la-engine__fx-puff1, .la-engine .la-engine__fx-puff2 { animation: none !important; } }
`

export function EngineIcon({ size = 24, animate, className, ...props }: EngineIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const boresId = `la-engine-bores-${uid}`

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
      className={`la-engine${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={boresId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <path className="la-engine__p1" fill="black" stroke="none" d="M7.4 10.3a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
          <path className="la-engine__p2" fill="black" stroke="none" d="M10.8 10.3a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
          <path className="la-engine__p3" fill="black" stroke="none" d="M14.2 10.3a.5.5 0 0 1 .5-.5h1.8a.5.5 0 0 1 .5.5v2.3a.5.5 0 0 1-.5.5h-.3v1.6h-1.2v-1.6h-.3a.5.5 0 0 1-.5-.5z" />
        </mask>
      </defs>
      <g className="la-engine__cap">
        <path d="M10 3h6" />
        <path d="M13 3v4" />
      </g>
      <path className="la-engine__fan" d="M2 10v6" />
      <path d="M2 13h4" />
      <path d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
      <g className="la-engine__fx-block" mask={`url(#${boresId})`}>
        <path className="la-engine__fx-block-fill" fill="currentColor" stroke="none" d="M6 16a2 2 0 0 0 2 2h1a2 2 0 0 1 1.6.8l.3.4a2 2 0 0 0 1.6.8h2.264a2 2 0 0 0 1.789-1.106l1.67-3.341a1 1 0 0 1 .895-.553H21a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 7h-4a1 1 0 0 0-.8.4l-.9 1.2a1 1 0 0 1-.8.4H7a1 1 0 0 0-1 1z" />
      </g>
      <path className="la-engine__fx-puff1" fill="currentColor" stroke="none" d="M19.4 5.8a1.5 1.5 0 0 1-.3-2.95a1.9 1.9 0 0 1 3.5-.35a1.7 1.7 0 0 1-.2 3.3z" />
      <path className="la-engine__fx-puff2" fill="currentColor" stroke="none" d="M19.4 5.8a1.5 1.5 0 0 1-.3-2.95a1.9 1.9 0 0 1 3.5-.35a1.7 1.7 0 0 1-.2 3.3z" />
    </svg>
  )
}

export default EngineIcon
