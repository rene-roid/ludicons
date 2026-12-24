import { type SVGProps, useId } from 'react'

export interface VibrateOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// No calls: the slash pulls out, the phone heals and a call comes in as in vibrate, brrr, brrr; in the middle of the
// second ring the slash strikes, and caller and buzz are dead at once.
const css = `
.la-vibrate-off .la-vibrate-off__phone { transform-box: view-box; transform-origin: 12px 12px; }
.la-vibrate-off .la-vibrate-off__fx-call { opacity: 0; }
.la-vibrate-off .la-vibrate-off__fx-whole { opacity: 0; }
.la-vibrate-off:hover .la-vibrate-off__phone, .la-vibrate-off.la-on .la-vibrate-off__phone { animation: la-vibrate-off-buzz 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__left, .la-vibrate-off.la-on .la-vibrate-off__left { animation: la-vibrate-off-left 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__right, .la-vibrate-off.la-on .la-vibrate-off__right { animation: la-vibrate-off-right 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__fx-call, .la-vibrate-off.la-on .la-vibrate-off__fx-call { animation: la-vibrate-off-call-show 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__slash, .la-vibrate-off.la-on .la-vibrate-off__slash { animation: la-vibrate-off-slash 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__jolt, .la-vibrate-off.la-on .la-vibrate-off__jolt { animation: la-vibrate-off-jolt 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__fx-whole, .la-vibrate-off.la-on .la-vibrate-off__fx-whole { animation: la-vibrate-off-whole-show 1.2s both; }
.la-vibrate-off:hover .la-vibrate-off__cut, .la-vibrate-off.la-on .la-vibrate-off__cut { animation: la-vibrate-off-cut-hide 1.2s both; }
@keyframes la-vibrate-off-buzz {
  0% { transform: none; animation-timing-function: linear; }
  19.17% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  22.08% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  26.67% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31.25% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  35.83% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40.42% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  45% { transform: none; animation-timing-function: linear; }
  53.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56.25% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60.83% { transform: translate(-0.9px, 0px) rotate(-7deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.58% { transform: translate(0.9px, 0px) rotate(7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  71.67%, 100% { transform: none; }
}
@keyframes la-vibrate-off-left {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.33% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; transform: translate(-1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  12.58% { opacity: 0; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  40% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { opacity: 1; transform: translate(-1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; transform: translate(2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-off-right {
  0% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  3.33% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  12.5% { opacity: 1; transform: translate(1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  12.58% { opacity: 0; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  22.5% { opacity: 1; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.83% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: linear; }
  40% { opacity: 1; transform: none; stroke-width: 2px; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  47.5% { opacity: 1; transform: translate(1.2px, 0px); stroke-width: 0.2px; animation-timing-function: steps(1, end); }
  47.58% { opacity: 0; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: steps(1, end); }
  56.67% { opacity: 1; transform: translate(-2.2px, 0px); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  65%, 100% { opacity: 1; transform: none; stroke-width: 2px; }
}
@keyframes la-vibrate-off-call-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.67% { opacity: 1; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; }
}
@keyframes la-vibrate-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  9.17% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  9.25% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  60.83% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  66.67%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-vibrate-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  66.67% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  70.83% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  87.5%, 100% { transform: none; }
}
@keyframes la-vibrate-off-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 0; }
}
@keyframes la-vibrate-off-cut-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  66.67%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-vibrate-off .la-vibrate-off__phone, .la-vibrate-off .la-vibrate-off__left, .la-vibrate-off .la-vibrate-off__right, .la-vibrate-off .la-vibrate-off__fx-call, .la-vibrate-off .la-vibrate-off__slash, .la-vibrate-off .la-vibrate-off__jolt, .la-vibrate-off .la-vibrate-off__fx-whole, .la-vibrate-off .la-vibrate-off__cut { animation: none !important; } }
`

export function VibrateOffIcon({ size = 24, animate, className, ...props }: VibrateOffIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-vibrate-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-vibrate-off-caller-${uid}`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <path fill="#fff" stroke="none" d="M-6-6h36v36h-36z" />
          <path fill="#000" stroke="none" d="M12 7.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM8.9 15.4a3.1 3.1 0 0 1 6.2 0z" />
        </mask>
      </defs>
      <g className="la-vibrate-off__jolt">
        <path className="la-vibrate-off__left" d="m2 8 2 2-2 2 2 2-2 2" />
        <path className="la-vibrate-off__right" d="m22 8-2 2 2 2-2 2 2 2" />
        <g className="la-vibrate-off__cut">
          <path d="M10.657 5H14a2 2 0 0 1 2 2v3.343" />
          <path d="M16 16v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8" />
        </g>
        <g className="la-vibrate-off__phone">
          <rect className="la-vibrate-off__fx-whole" x="8" y="5" width="8" height="14" rx="2" />
          <rect className="la-vibrate-off__fx-call" mask={`url(#la-vibrate-off-caller-${uid})`} x="8" y="5" width="8" height="14" rx="2" fill="currentColor" />
        </g>
        <path className="la-vibrate-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default VibrateOffIcon
