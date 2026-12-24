import { type SVGProps, useId } from 'react'

export interface MegaphoneOffIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Silenced: the slash pulls out, the cuts heal and it starts shouting like megaphone (ink rushes through the horn
// and bursts out as waves); in the middle of the second shout the slash strikes, and ink, waves and horn stop dead.
const css = `
.la-megaphone-off { overflow: visible; }
.la-megaphone-off .la-megaphone-off__horn { transform-box: view-box; transform-origin: 9px 17px; }
.la-megaphone-off .la-megaphone-off__fx-wave-a, .la-megaphone-off .la-megaphone-off__fx-wave-b, .la-megaphone-off .la-megaphone-off__fx-wave-c { opacity: 0; transform-box: view-box; transform-origin: 13px 10px; }
.la-megaphone-off .la-megaphone-off__fx-ink { opacity: 0; }
.la-megaphone-off .la-megaphone-off__fx-whole { opacity: 0; }
.la-megaphone-off:hover .la-megaphone-off__horn, .la-megaphone-off.la-on .la-megaphone-off__horn { animation: la-megaphone-off-shout 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__sweep, .la-megaphone-off.la-on .la-megaphone-off__sweep { animation: la-megaphone-off-ink 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-ink, .la-megaphone-off.la-on .la-megaphone-off__fx-ink { animation: la-megaphone-off-ink-show 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-wave-a, .la-megaphone-off.la-on .la-megaphone-off__fx-wave-a { animation: la-megaphone-off-wave-a 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-wave-b, .la-megaphone-off.la-on .la-megaphone-off__fx-wave-b { animation: la-megaphone-off-wave-b 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-wave-c, .la-megaphone-off.la-on .la-megaphone-off__fx-wave-c { animation: la-megaphone-off-wave-c 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__slash, .la-megaphone-off.la-on .la-megaphone-off__slash { animation: la-megaphone-off-slash 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__jolt, .la-megaphone-off.la-on .la-megaphone-off__jolt { animation: la-megaphone-off-jolt 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__fx-whole, .la-megaphone-off.la-on .la-megaphone-off__fx-whole { animation: la-megaphone-off-whole-show 1.08s both; }
.la-megaphone-off:hover .la-megaphone-off__cut, .la-megaphone-off.la-on .la-megaphone-off__cut { animation: la-megaphone-off-cut-hide 1.08s both; }
@keyframes la-megaphone-off-shout {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.89% { transform: translateX(-0.6px) rotate(6deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25% { transform: translateX(0px) rotate(-8deg); animation-timing-function: linear; }
  27.78% { transform: translateX(0px) rotate(-8deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32.41% { transform: translateX(-1px) rotate(-10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  44.44% { transform: translateX(0px) rotate(-6deg); animation-timing-function: linear; }
  51.85% { transform: translateX(0px) rotate(-7deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57.41% { transform: translateX(-1px) rotate(-11deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.89% { transform: translateX(-0.6px) rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  70.37%, 100% { transform: none; }
}
@keyframes la-megaphone-off-ink {
  0% { transform: none; animation-timing-function: linear; }
  12.96% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  26.85% { transform: translateX(20.5px); animation-timing-function: linear; }
  30.56% { transform: translateX(20.5px); animation-timing-function: linear; }
  38.89% { transform: translateX(41px); animation-timing-function: steps(1, end); }
  39.35% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.78% { transform: translateX(20.5px); animation-timing-function: linear; }
  67.59% { transform: translateX(20.5px); animation-timing-function: steps(1, end); }
  68.06%, 100% { transform: none; }
}
@keyframes la-megaphone-off-ink-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  12.04% { opacity: 1; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; }
}
@keyframes la-megaphone-off-wave-a {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  26.85% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.3% { opacity: 1; transform: scale(1.34); stroke-width: 1.43px; animation-timing-function: linear; }
  50.93% { opacity: 1; transform: scale(1.4); stroke-width: 0px; animation-timing-function: steps(1, end); }
  51.02%, 100% { opacity: 0; transform: scale(1); stroke-width: 0px; }
}
@keyframes la-megaphone-off-wave-b {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  52.78% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.59% { opacity: 1; transform: scale(1.65); stroke-width: 1.21px; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; transform: scale(1.65); stroke-width: 0px; }
}
@keyframes la-megaphone-off-wave-c {
  0% { opacity: 0; transform: scale(1); stroke-width: 2px; animation-timing-function: steps(1, end); }
  59.26% { opacity: 1; transform: scale(1); stroke-width: 2px; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67.59% { opacity: 1; transform: scale(1.3); stroke-width: 1.54px; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; transform: scale(1.3); stroke-width: 0px; }
}
@keyframes la-megaphone-off-slash {
  0% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; animation-timing-function: cubic-bezier(.5, 0, .8, .6); }
  10.19% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  10.28% { opacity: 0; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: steps(1, end); }
  61.11% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: .96; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  67.59%, 100% { opacity: 1; stroke-dasharray: 1.05 1.05; stroke-dashoffset: 0; }
}
@keyframes la-megaphone-off-jolt {
  0% { transform: none; animation-timing-function: linear; }
  67.59% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.22% { transform: translate(1px, 1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90.74%, 100% { transform: none; }
}
@keyframes la-megaphone-off-whole-show {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  10.19% { opacity: 1; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 0; }
}
@keyframes la-megaphone-off-cut-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10.19% { opacity: 0; animation-timing-function: steps(1, end); }
  67.69%, 100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-megaphone-off .la-megaphone-off__horn, .la-megaphone-off .la-megaphone-off__sweep, .la-megaphone-off .la-megaphone-off__fx-ink, .la-megaphone-off .la-megaphone-off__fx-wave-a, .la-megaphone-off .la-megaphone-off__fx-wave-b, .la-megaphone-off .la-megaphone-off__fx-wave-c, .la-megaphone-off .la-megaphone-off__slash, .la-megaphone-off .la-megaphone-off__jolt, .la-megaphone-off .la-megaphone-off__fx-whole, .la-megaphone-off .la-megaphone-off__cut { animation: none !important; } }
`

export function MegaphoneOffIcon({ size = 24, animate, className, ...props }: MegaphoneOffIconProps) {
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
      className={`la-megaphone-off${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-megaphone-off-ink-${uid}`}>
          <rect className="la-megaphone-off__sweep" x="-19.5" y="0" width="20.5" height="24" />
        </clipPath>
      </defs>
      <g className="la-megaphone-off__jolt">
        <g className="la-megaphone-off__cut">
          <path d="M11.636 6A13 13 0 0 0 19.4 3.2 1 1 0 0 1 21 4v11.344" />
          <path d="M14.378 14.357A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h1" />
          <path d="M8 8v6" />
        </g>
        <g className="la-megaphone-off__horn">
          <g clipPath={`url(#la-megaphone-off-ink-${uid})`}>
            <path className="la-megaphone-off__fx-ink" fill="currentColor" stroke="none" d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
          </g>
          <g className="la-megaphone-off__fx-whole">
            <path className="la-megaphone-off__fx-whole-horn" d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
            <path className="la-megaphone-off__fx-whole-seam" d="M8 6v8" />
          </g>
          <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
          <path className="la-megaphone-off__fx-wave-a" d="M23.6 6.4q1.6 3.6 0 7.2" />
          <path className="la-megaphone-off__fx-wave-b" d="M23.6 6.4q1.6 3.6 0 7.2" />
          <path className="la-megaphone-off__fx-wave-c" d="M23.6 6.4q1.6 3.6 0 7.2" />
        </g>
        <path className="la-megaphone-off__slash" pathLength={1} d="m2 2 20 20" />
      </g>
    </svg>
  )
}

export default MegaphoneOffIcon
