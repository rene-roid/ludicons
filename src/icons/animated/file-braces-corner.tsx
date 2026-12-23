import type { SVGProps } from 'react'

export interface FileBracesCornerIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An object in braces, as in file-braces: a solid ball of data swells up between them, shoving them apart; they hold it a beat,
// then clamp down and squeeze it out of existence, and ease back apart.
const css = `
.la-file-braces-corner__fx-object { transform-box: view-box; transform-origin: 7px 18px; }
.la-file-braces-corner__fx-object { opacity: 0; }
.la-file-braces-corner:hover .la-file-braces-corner__left, .la-file-braces-corner.la-on .la-file-braces-corner__left { animation: la-file-braces-corner-left 1.1s both; }
.la-file-braces-corner:hover .la-file-braces-corner__right, .la-file-braces-corner.la-on .la-file-braces-corner__right { animation: la-file-braces-corner-right 1.1s both; }
.la-file-braces-corner:hover .la-file-braces-corner__fx-object, .la-file-braces-corner.la-on .la-file-braces-corner__fx-object { animation: la-file-braces-corner-object 1.1s both, la-file-braces-corner-show 1.1s both; }
@keyframes la-file-braces-corner-left {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: translateX(-1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 70% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-braces-corner-right {
  0%, 6% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: translateX(1.3px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 70% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  96%, 100% { transform: none; }
}
@keyframes la-file-braces-corner-show {
  0%, 4% { opacity: 0; }
  4.1%, 64% { opacity: 1; }
  64.1%, 100% { opacity: 0; }
}
@keyframes la-file-braces-corner-object {
  0%, 4% { transform: scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 52% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64%, 100% { transform: scale(.35, 1.1); }
}
@media (prefers-reduced-motion: reduce) { .la-file-braces-corner .la-file-braces-corner__left, .la-file-braces-corner .la-file-braces-corner__right, .la-file-braces-corner .la-file-braces-corner__fx-object { animation: none !important; } }
`

export function FileBracesCornerIcon({ size = 24, animate, className, ...props }: FileBracesCornerIconProps) {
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
      className={`la-file-braces-corner${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path d="M14 22h4a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v6" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <circle className="la-file-braces-corner__fx-object" cx="7" cy="18" r="2.1" fill="currentColor" stroke="none" />
      <path className="la-file-braces-corner__left" d="M5 14a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1 1 1 0 0 1 1 1v2a1 1 0 0 0 1 1" />
      <path className="la-file-braces-corner__right" d="M9 22a1 1 0 0 0 1-1v-2a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1" />
    </svg>
  )
}

export default FileBracesCornerIcon
