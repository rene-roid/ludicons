import type { SVGProps } from 'react'

export interface FileBoxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Parcel with its papers: the page is tipped back and slapped down so hard that the box at its corner is thrown up,
// tilting, and drops back with a thud that knocks the page down once more.
const css = `
.la-file-box__box { transform-box: view-box; transform-origin: 7px 16.5px; }
.la-file-box__page { transform-box: view-box; transform-origin: 12px 12px; }
.la-file-box:hover .la-file-box__page, .la-file-box.la-on .la-file-box__page { animation: la-file-box-handle 1s both; }
.la-file-box:hover .la-file-box__box, .la-file-box.la-on .la-file-box__box { animation: la-file-box-box 1s both; }
@keyframes la-file-box-handle {
  0% { transform: none; animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  20%, 30% { transform: rotate(-7deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  54%, 70% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  88%, 100% { transform: none; }
}
@keyframes la-file-box-box {
  0%, 38% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  55% { transform: translate(2.3px, -1.9px) rotate(18deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  71%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-box .la-file-box__page, .la-file-box .la-file-box__box { animation: none !important; } }
`

export function FileBoxIcon({ size = 24, animate, className, ...props }: FileBoxIconProps) {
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
      <g className="la-file-box__page">
        <path d="M14 2v5a1 1 0 0 0 1 1h5" />
        <path d="M14.692 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v3.804" />
        <g className="la-file-box__box">
          <path d="M2.264 13.752 7 16.5l4.737-2.748" />
          <path d="M2.995 13.014A2 2 0 0 0 2 14.744v3.516a2 2 0 0 0 .996 1.73l3 1.74a2 2 0 0 0 2.008 0l3-1.74A2 2 0 0 0 12 18.26v-3.517a2 2 0 0 0-.995-1.73l-3-1.742a2 2 0 0 0-1.892-.064z" />
          <path d="M7 16.5V22" />
        </g>
      </g>
    </svg>
  )
}

export default FileBoxIcon
