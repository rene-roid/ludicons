import { type SVGProps, useId } from 'react'

export interface MousePlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// It is a real mouse after all: two round ears pop up, a pair of beady eyes opens, the wheel rolls down and is its nose, and it
// twitches its whiskers, sniffs left and right for cheese, blinks at you, and is a computer mouse again.
const css = `
.la-mouse-playful .la-mouse-playful__fx-ear-l, .la-mouse-playful .la-mouse-playful__fx-ear-r, .la-mouse-playful .la-mouse-playful__fx-eyes { opacity: 0; transform-box: fill-box; transform-origin: center; }
.la-mouse-playful .la-mouse-playful__fx-whiskers { opacity: 0; transform-box: view-box; transform-origin: 12px 15px; }
.la-mouse-playful:hover .la-mouse-playful__fx-ear-l, .la-mouse-playful.la-on .la-mouse-playful__fx-ear-l { animation: la-mouse-playful-ear-l 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__fx-ear-r, .la-mouse-playful.la-on .la-mouse-playful__fx-ear-r { animation: la-mouse-playful-ear-r 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__wheel, .la-mouse-playful.la-on .la-mouse-playful__wheel { animation: la-mouse-playful-wheel 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__nose, .la-mouse-playful.la-on .la-mouse-playful__nose { animation: la-mouse-playful-nose 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__look, .la-mouse-playful.la-on .la-mouse-playful__look { animation: la-mouse-playful-look 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__fx-eyes, .la-mouse-playful.la-on .la-mouse-playful__fx-eyes { animation: la-mouse-playful-eyes 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__fx-whiskers, .la-mouse-playful.la-on .la-mouse-playful__fx-whiskers { animation: la-mouse-playful-whiskers 1.35s both; }
.la-mouse-playful:hover .la-mouse-playful__twitch, .la-mouse-playful.la-on .la-mouse-playful__twitch { animation: la-mouse-playful-twitch 1.35s both; }
@keyframes la-mouse-playful-ear-l {
  0% { opacity: 0; transform: translate(3px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: translate(3px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  13.33%, 78% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90%, 100% { opacity: 1; transform: translate(3px, 3px) scale(.3); }
}
@keyframes la-mouse-playful-ear-r {
  0% { opacity: 0; transform: translate(-3px, 3px) scale(.3); animation-timing-function: steps(1, end); }
  8.15% { opacity: 1; transform: translate(-3px, 3px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.04%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  92%, 100% { opacity: 1; transform: translate(-3px, 3px) scale(.3); }
}
@keyframes la-mouse-playful-wheel {
  0%, 4.44% { transform: none; stroke-dasharray: 4.2 9; stroke-width: 2; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  17.04%, 80.74% { transform: translateY(8.4px); stroke-dasharray: .6 9; stroke-width: 2.8; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95.56%, 100% { transform: none; stroke-dasharray: 4.2 9; stroke-width: 2; }
}
@keyframes la-mouse-playful-nose {
  0%, 22.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.41% { transform: translate(-1.4px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.59% { transform: translate(-1.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { transform: translate(-1.4px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.96% { transform: translate(1.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.15% { transform: translate(1.4px, -1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33% { transform: translate(1.4px, 0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52%, 100% { transform: none; }
}
@keyframes la-mouse-playful-look {
  0%, 22.22% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  27.41%, 38.52% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43.7%, 54.07% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52%, 100% { transform: none; }
}
@keyframes la-mouse-playful-eyes {
  0% { opacity: 0; transform: scale(.2); animation-timing-function: steps(1, end); }
  14.07% { opacity: 1; transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  22.22%, 65.19% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68.89%, 72.59% { opacity: 1; transform: scale(1.1, .15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.04%, 78.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84.44% { opacity: 1; transform: scale(.2); animation-timing-function: steps(1, end); }
  84.52%, 100% { opacity: 0; transform: none; }
}
@keyframes la-mouse-playful-whiskers {
  0% { opacity: 0; transform: scaleX(.5); animation-timing-function: steps(1, end); }
  14% { opacity: 1; transform: scaleX(.5); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23%, 74% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  85%, 100% { opacity: 1; transform: scaleX(.5); }
}
@keyframes la-mouse-playful-twitch {
  0%, 22.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27.41% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  32.59% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37.78% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42.96% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48.15% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53.33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  58.52% { transform: translateY(-.9px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63.7%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mouse-playful .la-mouse-playful__fx-ear-l, .la-mouse-playful .la-mouse-playful__fx-ear-r, .la-mouse-playful .la-mouse-playful__wheel, .la-mouse-playful .la-mouse-playful__nose, .la-mouse-playful .la-mouse-playful__look, .la-mouse-playful .la-mouse-playful__fx-eyes, .la-mouse-playful .la-mouse-playful__fx-whiskers, .la-mouse-playful .la-mouse-playful__twitch { animation: none !important; } }
`

export function MousePlayfulIcon({ size = 24, animate, className, ...props }: MousePlayfulIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const headId = `la-mouse-playful-head-${uid}`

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
      className={`la-mouse-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={headId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <rect x="5" y="2" width="14" height="20" rx="7" fill="black" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${headId})`}>
        <circle className="la-mouse-playful__fx-ear-l" cx="4.7" cy="5" r="3.1" />
        <circle className="la-mouse-playful__fx-ear-r" cx="19.3" cy="5" r="3.1" />
        <g className="la-mouse-playful__twitch">
          <path className="la-mouse-playful__fx-whiskers" strokeWidth={1.5} d="M2.9 13.9 1.2 13.2M2.9 16.6 1.2 17.2M21.1 13.9l1.7-.7M21.1 16.6l1.7.6" />
        </g>
      </g>
      <rect x="5" y="2" width="14" height="20" rx="7" />
      <g className="la-mouse-playful__nose">
        <path className="la-mouse-playful__wheel" d="M12 6v4" />
      </g>
      <g className="la-mouse-playful__look">
        <circle className="la-mouse-playful__fx-eyes" cx="9" cy="10.4" r="1.5" fill="currentColor" stroke="none" />
        <circle className="la-mouse-playful__fx-eyes" cx="15" cy="10.4" r="1.5" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default MousePlayfulIcon
