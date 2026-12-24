import { useId, type SVGProps } from 'react'

export interface FaceAngryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boiling over: the brows clamp down and the anger climbs up the face from the chin until the whole head is solid with
// rage; it shakes, grits its teeth, and steam blasts out of both ears twice. Then it all drains away and it is only cross again.
const css = `
.la-face-angry { overflow: visible; }
.la-face-angry .la-face-angry__browl { transform-box: view-box; transform-origin: 8.5px 11px; }
.la-face-angry .la-face-angry__browr { transform-box: view-box; transform-origin: 15.5px 11px; }
.la-face-angry .la-face-angry__fx-heat, .la-face-angry .la-face-angry__fx-roar { opacity: 0; }
.la-face-angry .la-face-angry__fx-roar-in { transform-box: view-box; transform-origin: 12px 16.5px; }
.la-face-angry .la-face-angry__fx-steam { opacity: 0; }
.la-face-angry .la-face-angry__fx-steam-l { transform-box: view-box; transform-origin: 1.5px 8px; }
.la-face-angry .la-face-angry__fx-steam-r { transform-box: view-box; transform-origin: 22.5px 8px; }
.la-face-angry:hover .la-face-angry__head, .la-face-angry.la-on .la-face-angry__head { animation: la-face-angry-head 1.25s both; }
.la-face-angry:hover .la-face-angry__browl, .la-face-angry.la-on .la-face-angry__browl { animation: la-face-angry-browl 1.25s both; }
.la-face-angry:hover .la-face-angry__browr, .la-face-angry.la-on .la-face-angry__browr { animation: la-face-angry-browr 1.25s both; }
.la-face-angry:hover .la-face-angry__mouth, .la-face-angry.la-on .la-face-angry__mouth { animation: la-face-angry-mouth 1.25s steps(1, end) both; }
.la-face-angry:hover .la-face-angry__fx-roar, .la-face-angry.la-on .la-face-angry__fx-roar { animation: la-face-angry-fx-roar 1.25s steps(1, end) both; }
.la-face-angry:hover .la-face-angry__fx-roar-in, .la-face-angry.la-on .la-face-angry__fx-roar-in { animation: la-face-angry-fx-roar-in 1.25s both; }
.la-face-angry:hover .la-face-angry__fx-heat, .la-face-angry.la-on .la-face-angry__fx-heat { animation: la-face-angry-fx-heat 1.25s steps(1, end) both; }
.la-face-angry:hover .la-face-angry__fx-heat-in, .la-face-angry.la-on .la-face-angry__fx-heat-in { animation: la-face-angry-fx-heat-in 1.25s both; }
.la-face-angry:hover .la-face-angry__fx-steam, .la-face-angry.la-on .la-face-angry__fx-steam { animation: la-face-angry-fx-steam 1.25s steps(1, end) both; }
.la-face-angry:hover .la-face-angry__fx-steam-l, .la-face-angry.la-on .la-face-angry__fx-steam-l { animation: la-face-angry-fx-steam-l 1.25s both; }
.la-face-angry:hover .la-face-angry__fx-steam-r, .la-face-angry.la-on .la-face-angry__fx-steam-r { animation: la-face-angry-fx-steam-r 1.25s both; }
@keyframes la-face-angry-head {
  0% { transform: none; animation-timing-function: steps(1, end); }
  40% { transform: translate(-0.8px, -0.3px); animation-timing-function: steps(1, end); }
  43.6% { transform: translate(0.8px, 0.4px); animation-timing-function: steps(1, end); }
  47.2% { transform: translate(-0.8px, 0.4px); animation-timing-function: steps(1, end); }
  50.8% { transform: translate(0.8px, -0.3px); animation-timing-function: steps(1, end); }
  54.4% { transform: translate(-0.8px, 0.4px); animation-timing-function: steps(1, end); }
  58% { transform: translate(0.8px, 0.4px); animation-timing-function: steps(1, end); }
  61.6% { transform: translate(-0.8px, -0.3px); animation-timing-function: steps(1, end); }
  65.2% { transform: translate(0.8px, 0.4px); animation-timing-function: steps(1, end); }
  68.8% { transform: translate(-0.8px, 0.4px); animation-timing-function: steps(1, end); }
  72.4%, 100% { transform: none; }
}
@keyframes la-face-angry-browl {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.2% { transform: translate(.2px, .5px) rotate(14deg) scale(1.1); animation-timing-function: steps(1, end); }
  74.4% { transform: translate(.2px, .5px) rotate(14deg) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@keyframes la-face-angry-browr {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  11.2% { transform: translate(-.2px, .5px) rotate(-14deg) scale(1.1); animation-timing-function: steps(1, end); }
  74.4% { transform: translate(-.2px, .5px) rotate(-14deg) scale(1.1); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  89.6%, 100% { transform: none; }
}
@keyframes la-face-angry-mouth {
  0% { opacity: 1; }
  39.2% { opacity: 0; }
  74.4%, 100% { opacity: 1; }
}
@keyframes la-face-angry-fx-roar {
  0% { opacity: 0; }
  39.2% { opacity: 1; }
  74.4%, 100% { opacity: 0; }
}
@keyframes la-face-angry-fx-roar-in {
  0% { transform: scale(.6); animation-timing-function: steps(1, end); }
  39.2% { transform: scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46.4%, 100% { transform: none; }
}
@keyframes la-face-angry-fx-heat {
  0% { opacity: 0; }
  7.2% { opacity: 1; }
  94.4%, 100% { opacity: 0; }
}
@keyframes la-face-angry-fx-heat-in {
  0% { transform: none; animation-timing-function: steps(1, end); }
  7.2% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  39.2% { transform: translate(9px, -23px); animation-timing-function: steps(1, end); }
  72% { transform: translate(9px, -23px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.4%, 100% { transform: translate(18px, 0); }
}
@keyframes la-face-angry-fx-steam {
  0% { opacity: 0; }
  40% { opacity: 1; }
  58.4% { opacity: 0; }
  58.8% { opacity: 1; }
  77.2%, 100% { opacity: 0; }
}
@keyframes la-face-angry-fx-steam-l {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  40% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.6% { transform: translate(-2.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.4% { transform: translate(-3.4px, -2.6px) scale(.2); animation-timing-function: steps(1, end); }
  58.8% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.4% { transform: translate(-2.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.2%, 100% { transform: translate(-3.4px, -2.6px) scale(.2); }
}
@keyframes la-face-angry-fx-steam-r {
  0% { transform: scale(.4); animation-timing-function: steps(1, end); }
  40% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.6% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  58.4% { transform: translate(3.4px, -2.6px) scale(.2); animation-timing-function: steps(1, end); }
  58.8% { transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  72.4% { transform: translate(2.6px, -1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  77.2%, 100% { transform: translate(3.4px, -2.6px) scale(.2); }
}
@media (prefers-reduced-motion: reduce) { .la-face-angry .la-face-angry__head, .la-face-angry .la-face-angry__browl, .la-face-angry .la-face-angry__browr, .la-face-angry .la-face-angry__mouth, .la-face-angry .la-face-angry__fx-roar, .la-face-angry .la-face-angry__fx-roar-in, .la-face-angry .la-face-angry__fx-heat, .la-face-angry .la-face-angry__fx-heat-in, .la-face-angry .la-face-angry__fx-steam, .la-face-angry .la-face-angry__fx-steam-l, .la-face-angry .la-face-angry__fx-steam-r { animation: none !important; } }
`

export function FaceAngryIcon({ size = 24, animate, className, ...props }: FaceAngryIconProps) {
  const id = `la-face-angry-${useId().replace(/\W/g, '')}`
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
      className={`la-face-angry${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-skull`}><circle cx="12" cy="12" r="10" /></clipPath>
        <mask id={`${id}-cool`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-face-angry__fx-heat" clipPath={`url(#${id}-skull)`}><path className="la-face-angry__fx-heat-in" fill="#000" stroke="none" d="M-10 23q2.5-2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0v26h-45z" /></g>
        </mask>
        <mask id={`${id}-ink`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g stroke="#000" strokeWidth={2.2}>
        <g className="la-face-angry__browr"><path d="M15 12v-1.584" /><path d="M17 10a5 5 0 0 0-3 1" /></g>
        <g className="la-face-angry__browl"><path d="M7 10a5 5 0 0 1 3 1" /><path d="M9 12v-1.584" /></g>
        <path className="la-face-angry__mouth" d="M9 17a5 5 0 0 1 6.001 0" />
        <g className="la-face-angry__fx-roar"><g className="la-face-angry__fx-roar-in"><path fill="#000" stroke="none" d="M8.8 14.3h6.4a2.2 2.2 0 0 1 0 4.4H8.8a2.2 2.2 0 0 1 0-4.4z" /><path stroke="#fff" strokeWidth={.9} strokeLinecap="butt" d="M9.6 14v5M12 14v5M14.4 14v5M6 16.5h12" /></g></g>
          </g>
        </mask>
      </defs>
      <g className="la-face-angry__head">
      <g mask={`url(#${id}-cool)`}>
      <g className="la-face-angry__browr"><path d="M15 12v-1.584" /><path d="M17 10a5 5 0 0 0-3 1" /></g>
      <g className="la-face-angry__browl"><path d="M7 10a5 5 0 0 1 3 1" /><path d="M9 12v-1.584" /></g>
      <path className="la-face-angry__mouth" d="M9 17a5 5 0 0 1 6.001 0" />
      </g>
      <g clipPath={`url(#${id}-skull)`}>
        <g mask={`url(#${id}-ink)`}><g className="la-face-angry__fx-heat"><path className="la-face-angry__fx-heat-in" fill="currentColor" stroke="none" d="M-10 23q2.5-2 5 0t5 0 5 0 5 0 5 0 5 0 5 0 5 0 5 0v26h-45z" /></g></g>
      </g>
      <circle cx="12" cy="12" r="10" />
      </g>
      <g className="la-face-angry__fx-steam" fill="currentColor" stroke="none">
        <path className="la-face-angry__fx-steam-l" d="M.6 9.6a1.9 1.9 0 0 1-2.8 1 2 2 0 0 1-2.9-2.3A2 2 0 0 1-3 5.2a2.2 2.2 0 0 1 3.6 1.3A1.7 1.7 0 0 1 .6 9.6z" />
        <path className="la-face-angry__fx-steam-r" d="M23.4 9.6a1.9 1.9 0 0 0 2.8 1 2 2 0 0 0 2.9-2.3A2 2 0 0 0 27 5.2a2.2 2.2 0 0 0-3.6 1.3 1.7 1.7 0 0 0 0 3.1z" />
      </g>
    </svg>
  )
}

export default FaceAngryIcon
