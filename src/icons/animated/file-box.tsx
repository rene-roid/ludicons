import { useId, type SVGProps } from 'react'

export interface FileBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Opened: the lid pops straight up off the box, showing the dark inside, hangs over it a beat, and drops back on with a thud.
// The lid is a copy of the box's own top face; a mask rides with it, cutting whatever it covers (the far rim and the page's
// edge) back by the gap Lucide leaves around the box.
const css = `
.la-file-box__fx-lid, .la-file-box__fx-shade, .la-file-box__fx-in { opacity: 0; }
.la-file-box:hover .la-file-box__box, .la-file-box.la-on .la-file-box__box { animation: la-file-box-thud 1s both; }
.la-file-box:hover .la-file-box__fx-lid, .la-file-box.la-on .la-file-box__fx-lid { animation: la-file-box-lid 1s both, la-file-box-show 1s both; }
.la-file-box:hover .la-file-box__fx-shade, .la-file-box.la-on .la-file-box__fx-shade { animation: la-file-box-lid 1s both, la-file-box-show 1s both; }
.la-file-box:hover .la-file-box__fx-in, .la-file-box.la-on .la-file-box__fx-in { animation: la-file-box-show 1s both; }
@keyframes la-file-box-lid {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 60% { transform: translateY(-5.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  78%, 100% { transform: none; }
}
@keyframes la-file-box-thud {
  0% { transform: none; animation-timing-function: ease-in-out; }
  10% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24%, 77% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  81% { transform: translateY(.6px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-box-show {
  0%, 7% { opacity: 0; }
  7.1%, 77.8% { opacity: 1; }
  77.9%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-box .la-file-box__box, .la-file-box .la-file-box__fx-lid, .la-file-box .la-file-box__fx-shade, .la-file-box .la-file-box__fx-in { animation: none !important; } }
`

export function FileBoxIcon({ size = 24, animate, className, ...props }: FileBoxIconProps) {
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
      className={`la-file-box${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-box-under-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-file-box__fx-shade" d="M7 11 11.737 13.752 7 16.5 2.264 13.752z" fill="#000" stroke="#000" strokeWidth={4.4} />
        </mask>
      </defs>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g mask={`url(#la-file-box-under-${id})`}>
        <path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804" />
        <g className="la-file-box__box">
          <path d="M2.264 13.752 7 16.5l4.737-2.748" />
          <path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
          <path d="M7 16.5V22" />
          <path className="la-file-box__fx-in" d="M7 11 11.737 13.752 7 16.5 2.264 13.752z" fill="currentColor" />
        </g>
      </g>
      <path className="la-file-box__fx-lid" d="M7 11 11.737 13.752 7 16.5 2.264 13.752z" />
    </svg>
  )
}

export default FileBoxIcon
