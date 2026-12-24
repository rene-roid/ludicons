import { useId, type SVGProps } from 'react'

export interface FileUpPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Uploading: the arrow crouches and is a rocket; the engine lights, smoke rolls out over the foot of the page on both sides, and it
// lifts off, up through the top of the page and away; then the next arrow comes up into its place.
// The rocket leaves the frame, so the icon lets it show; a mask riding with it keeps the page clear of it.
const css = `
.la-file-up-playful { overflow: visible; }
.la-file-up-playful__fx-ship { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-up-playful__fx-ship-fire { transform-box: view-box; transform-origin: 12px 18.8px; }
.la-file-up-playful__fx-puff-l, .la-file-up-playful__fx-puff-r { transform-box: fill-box; transform-origin: center; }
.la-file-up-playful__fx-ship, .la-file-up-playful__fx-puff-l, .la-file-up-playful__fx-puff-r { opacity: 0; }
.la-file-up-playful:hover .la-file-up-playful__arrow, .la-file-up-playful.la-on .la-file-up-playful__arrow { animation: la-file-up-playful-arrow 1.25s both; }
.la-file-up-playful:hover .la-file-up-playful__fx-ship, .la-file-up-playful.la-on .la-file-up-playful__fx-ship { animation: la-file-up-playful-launch 1.25s both; }
.la-file-up-playful:hover .la-file-up-playful__fx-ship-fire, .la-file-up-playful.la-on .la-file-up-playful__fx-ship-fire { animation: la-file-up-playful-fire 1.25s both; }
.la-file-up-playful:hover .la-file-up-playful__fx-puff-l, .la-file-up-playful.la-on .la-file-up-playful__fx-puff-l { animation: la-file-up-playful-puff-l 1.25s both; }
.la-file-up-playful:hover .la-file-up-playful__fx-puff-r, .la-file-up-playful.la-on .la-file-up-playful__fx-puff-r { animation: la-file-up-playful-puff-r 1.25s both; }
@keyframes la-file-up-playful-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  11% { opacity: 1; transform: translateY(1.4px); animation-timing-function: steps(1, end); }
  11.1%, 60% { opacity: 0; transform: translateY(11px); animation-timing-function: steps(1, end); }
  60.1% { opacity: 1; transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  95%, 100% { opacity: 1; transform: none; }
}
@keyframes la-file-up-playful-launch {
  0%, 11% { opacity: 0; transform: translateY(1px) scale(.7); animation-timing-function: steps(1, end); }
  11.1% { opacity: 1; transform: translateY(1px) scale(.7); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20%, 30% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  58% { opacity: 1; transform: translateY(-25px); animation-timing-function: steps(1, end); }
  58.1%, 100% { opacity: 0; transform: translateY(-25px); }
}
@keyframes la-file-up-playful-fire {
  0%, 21.9% { transform: scale(0); animation-timing-function: steps(1, end); }
  22% { transform: scale(1, .5); animation-timing-function: linear; }
  27% { transform: scale(1, .9); animation-timing-function: linear; }
  31% { transform: scale(1, .6); animation-timing-function: linear; }
  36% { transform: scale(1); animation-timing-function: linear; }
  42% { transform: scale(1, 1.4); animation-timing-function: linear; }
  48%, 100% { transform: scale(1, 1.1); }
}
@keyframes la-file-up-playful-puff-l {
  0%, 32% { opacity: 0; transform: translateX(2.6px) scale(.3); animation-timing-function: steps(1, end); }
  32.1% { opacity: 1; transform: translateX(2.6px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 52% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  64% { opacity: 1; transform: translateX(-0.8px) scale(0); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: scale(0); }
}
@keyframes la-file-up-playful-puff-r {
  0%, 32% { opacity: 0; transform: translateX(-2.6px) scale(.3); animation-timing-function: steps(1, end); }
  32.1% { opacity: 1; transform: translateX(-2.6px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  46%, 52% { opacity: 1; transform: none; animation-timing-function: ease-in; }
  64% { opacity: 1; transform: translateX(0.8px) scale(0); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: scale(0); }
}
@media (prefers-reduced-motion: reduce) { .la-file-up-playful .la-file-up-playful__arrow, .la-file-up-playful .la-file-up-playful__fx-ship, .la-file-up-playful .la-file-up-playful__fx-ship-fire, .la-file-up-playful .la-file-up-playful__fx-puff-l, .la-file-up-playful .la-file-up-playful__fx-puff-r { animation: none !important; } }
`

export function FileUpPlayfulIcon({ size = 24, animate, className, ...props }: FileUpPlayfulIconProps) {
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
      className={`la-file-up-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-up-playful-page-${id}`}><path d="M0-30h24v51H0z" /></clipPath>
        <mask id={`la-file-up-playful-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-up-playful__fx-ship" d="M12 8.4c2 1.7 2.9 3.7 2.9 5.9v.4l1.9 2.2v2.3l-2.7-1H9.9l-2.7 1v-2.3l1.9-2.2v-.4c0-2.2.9-4.2 2.9-5.9z" fill="#000" stroke="#000" strokeWidth={3} />
        </mask>
      </defs>
      <g mask={`url(#la-file-up-playful-clear-${id})`}>
        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      </g>
      <g fill="currentColor" stroke="none">
        <path className="la-file-up-playful__fx-puff-l" d="M5.6 20.6a1.5 1.5 0 0 1 .2-2.9 1.7 1.7 0 0 1 3.2-.2 1.6 1.6 0 0 1 .8 3.1z" />
        <path className="la-file-up-playful__fx-puff-r" d="M18.4 20.6a1.5 1.5 0 0 0-.2-2.9 1.7 1.7 0 0 0-3.2-.2 1.6 1.6 0 0 0-.8 3.1z" />
      </g>
      <g clipPath={`url(#la-file-up-playful-page-${id})`}>
        <g className="la-file-up-playful__arrow">
          <path d="M12 12v6" />
          <path d="m15 15-3-3-3 3" />
        </g>
        <g className="la-file-up-playful__fx-ship" fill="currentColor" stroke="none">
          <path className="la-file-up-playful__fx-ship-body" d="M12 8.4c2 1.7 2.9 3.7 2.9 5.9v.4l1.9 2.2v2.3l-2.7-1H9.9l-2.7 1v-2.3l1.9-2.2v-.4c0-2.2.9-4.2 2.9-5.9zM12 12.2a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z" fillRule="evenodd" />
          <path className="la-file-up-playful__fx-ship-fire" d="M10.3 18.8h3.4c0 1.4-.8 2.2-1.7 3.4-.9-1.2-1.7-2-1.7-3.4z" />
        </g>
      </g>
    </svg>
  )
}

export default FileUpPlayfulIcon
