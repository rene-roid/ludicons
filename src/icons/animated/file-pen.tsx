import { useId, type SVGProps } from 'react'

export interface FilePenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// The page comes to life: the pen, inked in solid, hops over it, dots one eye, dots the other and swings a smile underneath, then
// steps aside; the page blinks at you, and the pen wipes the face off on its way back.
// A mask riding with the pen keeps the page clear of it.
const css = `
.la-file-pen__pen { transform-box: view-box; transform-origin: 4px 22px; }
.la-file-pen__fx-eye-1, .la-file-pen__fx-eye-2 { transform-box: fill-box; transform-origin: center; }
.la-file-pen__fx-eye-1, .la-file-pen__fx-eye-2, .la-file-pen__fx-smile, .la-file-pen__fx-band { opacity: 0; }
.la-file-pen:hover .la-file-pen__pen, .la-file-pen.la-on .la-file-pen__pen { animation: la-file-pen-draw 1.25s both; }
.la-file-pen:hover .la-file-pen__nib, .la-file-pen.la-on .la-file-pen__nib { animation: la-file-pen-ink 1.25s both; }
.la-file-pen:hover .la-file-pen__fx-eye-1, .la-file-pen.la-on .la-file-pen__fx-eye-1 { animation: la-file-pen-eye-1 1.25s both; }
.la-file-pen:hover .la-file-pen__fx-eye-2, .la-file-pen.la-on .la-file-pen__fx-eye-2 { animation: la-file-pen-eye-2 1.25s both; }
.la-file-pen:hover .la-file-pen__fx-smile, .la-file-pen.la-on .la-file-pen__fx-smile { animation: la-file-pen-smile 1.25s both; }
.la-file-pen:hover .la-file-pen__fx-band, .la-file-pen.la-on .la-file-pen__fx-band { animation: la-file-pen-band 1.25s both; }
@keyframes la-file-pen-band {
  0%, 4.9% { opacity: 0; }
  5%, 90% { opacity: 1; }
  90.1%, 100% { opacity: 0; }
}
@keyframes la-file-pen-draw {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  12% { transform: translate(4.8px, -8.6px) rotate(-14deg) scale(0.88); animation-timing-function: steps(1, end); }
  12.1% { transform: translate(4.8px, -8.6px) rotate(-14deg) scale(0.88); animation-timing-function: ease-in-out; }
  16% { transform: translate(5.4px, -10px) rotate(-14deg) scale(0.88); animation-timing-function: ease-in-out; }
  22%, 23% { transform: translate(10.2px, -8.6px) rotate(-14deg) scale(0.88); animation-timing-function: ease-in-out; }
  30% { transform: translate(4.4px, -5px) rotate(-14deg) scale(0.88); animation-timing-function: linear; }
  34% { transform: translate(5.65px, -3.43px) rotate(-14deg) scale(0.88); animation-timing-function: linear; }
  38% { transform: translate(7.5px, -2.9px) rotate(-14deg) scale(0.88); animation-timing-function: linear; }
  42% { transform: translate(9.46px, -3.5px) rotate(-14deg) scale(0.88); animation-timing-function: linear; }
  46% { transform: translate(10.6px, -5px) rotate(-14deg) scale(0.88); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  58%, 78% { transform: translate(16.6px, 0px) rotate(-44deg) scale(0.95); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  97%, 100% { transform: none; }
}
@keyframes la-file-pen-ink {
  0%, 5% { fill: transparent; animation-timing-function: steps(1, end); }
  5.1%, 88% { fill: currentColor; animation-timing-function: linear; }
  94%, 100% { fill: transparent; }
}
@keyframes la-file-pen-eye-1 {
  0%, 11.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  12%, 62% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  65%, 67% { opacity: 1; transform: scale(1.15, .3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 84% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  84.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-pen-eye-2 {
  0%, 21.9% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  22%, 62% { opacity: 1; transform: none; animation-timing-function: ease-in-out; }
  65%, 67% { opacity: 1; transform: scale(1.15, .3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73%, 81% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  81.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-file-pen-smile {
  0%, 30% { opacity: 0; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  30.1% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: linear; }
  46%, 80% { opacity: 1; stroke-dasharray: 1.05 2; animation-timing-function: ease-in; }
  88% { opacity: 1; stroke-dasharray: .05 2; animation-timing-function: steps(1, end); }
  88.1%, 100% { opacity: 0; stroke-dasharray: .05 2; }
}
@media (prefers-reduced-motion: reduce) { .la-file-pen .la-file-pen__pen, .la-file-pen .la-file-pen__nib, .la-file-pen .la-file-pen__fx-eye-1, .la-file-pen .la-file-pen__fx-eye-2, .la-file-pen .la-file-pen__fx-smile, .la-file-pen .la-file-pen__fx-band { animation: none !important; } }
`

export function FilePenIcon({ size = 24, animate, className, ...props }: FilePenIconProps) {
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
      className={`la-file-pen${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-pen-clear-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-pen__pen" d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" fill="#000" stroke="#000" strokeWidth={5} />
        </mask>
        <mask id={`la-file-pen-bands-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-pen__fx-band" d="M9.4 11.6 14.4 16.6M3.9 16.9 9 22" stroke="#000" strokeWidth={1.2} />
        </mask>
      </defs>
      <g mask={`url(#la-file-pen-clear-${id})`}>
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path className="la-file-pen__fx-eye-1" d="M8.8 13.4h.01" strokeWidth={2.8} />
        <path className="la-file-pen__fx-eye-2" d="M14.2 13.4h.01" strokeWidth={2.8} />
        <path className="la-file-pen__fx-smile" pathLength={1} d="M8.4 17C9.4 19.8 13.6 19.8 14.6 17" />
      </g>
      <g mask={`url(#la-file-pen-clear-${id})`}>
        <path d="M12.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v9.34" />
      </g>
      <g mask={`url(#la-file-pen-bands-${id})`} className="la-file-pen__pen">
        <path className="la-file-pen__nib" d="M10.378 12.622a1 1 0 0 1 3 3.003L8.36 20.637a2 2 0 0 1-.854.506l-2.867.837a.5.5 0 0 1-.62-.62l.836-2.869a2 2 0 0 1 .506-.853z" />
      </g>
    </svg>
  )
}

export default FilePenIcon
